export interface Env {
  DB: D1Database;
  ASSETS: Fetcher;
  /** Optional: add an R2 binding named IMAGES to enable uploads. */
  IMAGES?: R2Bucket;

  ADMIN_TOKEN?: string;
  /** Outgoing mail. Absent in local dev, so every send must be optional-safe. */
  EMAIL?: SendEmail;
  SITE_NAME?: string;
  SITE_URL?: string;
  ALLOWED_ORIGINS?: string;
}

export type App = { Bindings: Env; Variables: { requestId: string } };
