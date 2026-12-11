/**
 * Outgoing mail for the public forms.
 *
 * Design rules, in order of importance:
 *
 * 1. Mail is a notification, never the record. The row is already in D1 before
 *    anything is sent, so a mail failure can never lose a submission.
 * 2. A missing binding (local dev, or a deploy before Email Routing was set up)
 *    must not break the form. It logs and carries on.
 * 3. Nothing user-supplied reaches the HTML without escaping.
 *
 * The recipient is pinned in wrangler.jsonc via send_email.destination_address,
 * so this code cannot be used to send mail anywhere else.
 */

const FROM = 'notifications@euquarter.eu';
const TO = 'patrick@live-communication.info';

const KIND_LABELS: Record<string, string> = {
  listing: 'A place or service',
  event: 'An event or club',
  correction: 'A correction',
  contact: 'Just say hello',
};

function escapeHtml(value: unknown): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** Plain-text block of "Label: value" lines, skipping empty values. */
function line(label: string, value: unknown): string | null {
  const text = String(value ?? '').trim();
  return text ? `${label}: ${text}` : null;
}

function row(label: string, value: unknown): string {
  const text = String(value ?? '').trim();
  if (!text) return '';
  return `<tr>
    <td style="padding:6px 12px 6px 0;color:#5a635d;font-size:13px;vertical-align:top;white-space:nowrap">${escapeHtml(label)}</td>
    <td style="padding:6px 0;color:#1d2421;font-size:13px;vertical-align:top">${escapeHtml(text)}</td>
  </tr>`;
}

function wrap(title: string, intro: string, table: string, body?: string): string {
  return `<!doctype html>
<html><body style="margin:0;padding:24px;background:#f5f5f0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif">
  <div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #deded5;border-radius:12px;overflow:hidden">
    <div style="padding:20px 24px;border-bottom:2px solid #5da53e">
      <p style="margin:0;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#5da53e;font-weight:600">EU Quarter</p>
      <h1 style="margin:6px 0 0;font-size:20px;line-height:1.3;color:#1d2421;font-weight:600">${escapeHtml(title)}</h1>
      <p style="margin:6px 0 0;font-size:13px;color:#5a635d">${escapeHtml(intro)}</p>
    </div>
    <div style="padding:20px 24px">
      <table style="width:100%;border-collapse:collapse">${table}</table>
      ${body ? `<div style="margin-top:16px;padding-top:16px;border-top:1px solid #deded5">
        <p style="margin:0 0 6px;font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:#5a635d;font-weight:600">Message</p>
        <p style="margin:0;font-size:14px;line-height:1.6;color:#1d2421;white-space:pre-wrap">${escapeHtml(body)}</p>
      </div>` : ''}
      <p style="margin:20px 0 0;font-size:12px;color:#8a938c">
        Saved in the database too — this mail is a notification, not the record.
        Manage it under Editors → Inbox on the site.
      </p>
    </div>
  </div>
</body></html>`;
}

export type SubmissionNotice = {
  id?: number;
  kind: string;
  name?: string | null;
  email?: string | null;
  phone?: string | null;
  subject?: string | null;
  message?: string | null;
  payload?: string | null;
};

export function buildSubmissionMail(data: SubmissionNotice): { subject: string; text: string; html: string } {
  const kindLabel = KIND_LABELS[data.kind] ?? data.kind;
  const who = data.subject?.trim() || data.name?.trim() || 'New suggestion';

  const lines = [
    line('Type', kindLabel),
    line('Name', data.name),
    line('Email', data.email),
    line('Phone', data.phone),
    line('About', data.subject),
    data.message ? `\n${data.message}\n` : null,
    data.payload ? `\nExtra: ${data.payload}` : null,
  ].filter(Boolean) as string[];

  const html = wrap(
    who,
    `New ${kindLabel.toLowerCase()} submitted through the website.`,
    [
      row('Type', kindLabel),
      row('Name', data.name),
      row('Email', data.email),
      row('Phone', data.phone),
      row('About', data.subject),
    ].join(''),
    data.message ?? undefined,
  );

  return {
    subject: `[EU Quarter] ${kindLabel}: ${who}`,
    text: `New ${kindLabel.toLowerCase()} via euquarter.eu\n\n${lines.join('\n')}\n`,
    html,
  };
}

export function buildSubscriberMail(data: {
  email: string;
  name?: string | null;
  municipality?: string | null;
  interests?: string | null;
}): { subject: string; text: string; html: string } {
  const table = [
    row('Email', data.email),
    row('Name', data.name),
    row('Municipality', data.municipality),
    row('Interests', data.interests),
  ].join('');

  return {
    subject: '[EU Quarter] New newsletter subscriber',
    text: `New subscriber\n\n${[
      line('Email', data.email),
      line('Name', data.name),
      line('Municipality', data.municipality),
      line('Interests', data.interests),
    ].filter(Boolean).join('\n')}\n`,
    html: wrap(data.email, 'Someone joined the newsletter list.', table),
  };
}

/**
 * Send, or explain why not. Never throws: the caller has already written the
 * row and must not fail because a mail did not go out.
 */
export async function sendNotification(
  email: SendEmail | undefined,
  message: { subject: string; text: string; html: string; replyTo?: string | null },
): Promise<{ sent: boolean; reason?: string }> {
  if (!email) {
    console.warn('[mail] EMAIL binding missing — skipping send');
    return { sent: false, reason: 'binding-missing' };
  }

  // Replying to the notification should reach the person who wrote in, not the
  // noreply mailbox it was sent from.
  const replyTo = message.replyTo && /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(message.replyTo)
    ? message.replyTo
    : undefined;

  try {
    await email.send({
      from: FROM,
      to: TO,
      ...(replyTo ? { replyTo } : {}),
      subject: message.subject,
      text: message.text,
      html: message.html,
    });
    console.log('[mail] sent', message.subject);
    return { sent: true };
  } catch (err) {
    // Most likely cause: destination address not yet verified, or the domain
    // is not onboarded for sending. Logged loudly so it shows up in `wrangler tail`.
    console.error('[mail] send failed', err instanceof Error ? err.message : err);
    return { sent: false, reason: 'send-failed' };
  }
}
