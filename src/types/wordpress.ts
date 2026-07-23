export interface WordPressRendered {
  rendered: string;
}

export interface WordPressPost {
  id: number;
  slug: string;
  date: string;
  modified: string;
  title: WordPressRendered;
  excerpt: WordPressRendered;
  content: WordPressRendered;
  featured_media: number;
  categories: number[];
}

export interface WordPressPage {
  id: number;
  slug: string;
  title: WordPressRendered;
  content: WordPressRendered;
}

export interface WordPressMedia {
  id: number;
  source_url: string;
  alt_text: string;
  media_details?: {
    width: number;
    height: number;
  };
}

export interface WordPressCategory {
  id: number;
  name: string;
  slug: string;
  count: number;
}
