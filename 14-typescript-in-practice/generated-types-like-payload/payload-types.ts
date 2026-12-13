// Hand-written file shaped like the payload-types.ts that Payload CMS generates.
// Real projects never edit it: it is rebuilt from the collection config.

export interface Media {
  id: string;
  alt: string;
  url?: string | null;
  width?: number | null;
  height?: number | null;
  updatedAt: string;
  createdAt: string;
}

export interface Team {
  id: string;
  name: string;
  // A relationship field: just an id (not loaded) OR the full Media object (loaded).
  logo?: (string | null) | Media;
  updatedAt: string;
  createdAt: string;
}

export interface Page {
  id: string;
  title: string;
  slug: string;
  heroImage?: (string | null) | Media;
  team?: (string | null) | Team;
  updatedAt: string;
  createdAt: string;
}
