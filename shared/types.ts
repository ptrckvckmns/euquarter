/**
 * Shared domain types — imported by the Worker, the React app and the CLI scripts,
 * so the website, the app and any CSV/XLS round-trip all agree on one shape.
 */

export type Status = 'published' | 'draft' | 'archived';
export type SubmissionStatus = 'new' | 'in_review' | 'accepted' | 'rejected' | 'spam';
export type SubmissionKind = 'listing' | 'event' | 'contact' | 'correction';
export type PartnerTier = 'featured' | 'founding' | 'exclusive';

export interface Category {
  slug: string;
  name: string;
  name_fr: string | null;
  name_nl: string | null;
  description: string | null;
  icon: string;
  color: string;
  sort_order: number;
}

export interface Neighborhood {
  slug: string;
  name: string;
  description: string | null;
  lat: number | null;
  lng: number | null;
  sort_order: number;
}

export interface Listing {
  id?: number;
  slug: string;
  name: string;
  category_slug: string;
  neighborhood_slug: string | null;
  tagline: string | null;
  description: string | null;
  address: string | null;
  postal_code: string | null;
  municipality: string | null;
  lat: number | null;
  lng: number | null;
  website: string | null;
  email: string | null;
  phone: string | null;
  instagram: string | null;
  facebook: string | null;
  price_range: string | null;
  hours: string | null;
  languages: string | null;
  tags: string | null;
  image_url: string | null;
  status: Status;
  featured: number;
  /**
   * Paid placement tier. null = pure editorial listing (the default, and the
   * only thing most listings will ever be). A paid tier never changes the
   * editorial sort order — see the two-track rule on /about#partners.
   */
  partner_tier?: PartnerTier | null;
  partner_since?: string | null;
  is_sample?: number;
  verified_at: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface EventItem {
  id?: number;
  slug: string;
  title: string;
  description: string | null;
  category_slug: string | null;
  listing_slug: string | null;
  venue_name: string | null;
  address: string | null;
  municipality: string | null;
  start_at: string;
  end_at: string | null;
  all_day: number;
  recurrence: string | null;
  url: string | null;
  ticket_url: string | null;
  price: string | null;
  organizer: string | null;
  image_url: string | null;
  status: Status;
  featured: number;
  is_sample?: number;
  created_at?: string;
  updated_at?: string;
}

export interface Submission {
  id?: number;
  kind: SubmissionKind;
  name: string | null;
  email: string | null;
  phone: string | null;
  subject: string | null;
  message: string | null;
  status: SubmissionStatus;
  source: string | null;
  created_at?: string;
}

export interface Subscriber {
  id?: number;
  email: string;
  name: string | null;
  municipality: string | null;
  interests: string | null;
  consent: number;
  source: string | null;
  created_at?: string;
}

export interface SiteMeta {
  categories: Category[];
  neighborhoods: Neighborhood[];
  settings: Record<string, string>;
}

export type DatasetName = 'listings' | 'events' | 'submissions' | 'subscribers';

/**
 * Canonical column order for exports. Import accepts these headers in any order
 * and ignores unknown ones, so a spreadsheet can be edited by a non-technical editor.
 */
export const DATASET_COLUMNS: Record<DatasetName, string[]> = {
  listings: [
    'slug', 'name', 'category_slug', 'neighborhood_slug', 'tagline', 'description',
    'address', 'postal_code', 'municipality', 'lat', 'lng', 'website', 'email', 'phone',
    'instagram', 'facebook', 'price_range', 'hours', 'languages', 'tags', 'image_url',
    'status', 'featured', 'verified_at',
  ],
  events: [
    'slug', 'title', 'description', 'category_slug', 'listing_slug', 'venue_name', 'address',
    'municipality', 'start_at', 'end_at', 'all_day', 'recurrence', 'url', 'ticket_url',
    'price', 'organizer', 'image_url', 'status', 'featured',
  ],
  submissions: [
    'id', 'kind', 'name', 'email', 'phone', 'subject', 'message', 'status', 'source', 'created_at',
  ],
  subscribers: [
    'email', 'name', 'municipality', 'interests', 'consent', 'source', 'created_at',
  ],
};

/** Columns that a re-import must never overwrite silently. */
export const PROTECTED_COLUMNS = ['created_at', 'id'];
