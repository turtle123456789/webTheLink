export interface Coordinates {
  lat: number | null;
  lng: number | null;
}

export interface Overview {
  scale: string;
  developer: string;
  exclusiveDistributor: string;
  legal: string;
  products: string;
  payment: string;
}

export interface Infrastructure {
  internal: string;
  external: string;
}

export interface Planning {
  description: string;
  advantages: string[];
}

export interface LocationHighlights {
  description: string;
  connections: string[];
  majorRoads: string[];
}

export interface Amenities {
  healthcare: string[];
  education: string[];
  commerce: string[];
  entertainment: string[];
}

export interface Masterplan {
  area: string;
  units: string;
  roadSystem: string;
  constructionDensity: string;
}

export interface Status {
  progress: string;
}

export interface Images {
  banner: string;
  gallery: string[];
}

export interface SEO {
  title: string;
  description: string;
  keywords: string;
}

export interface ProjectData {
  id: string;
  name: string;
  slug: string;
  province: string;
  district: string;
  location: string;
  coordinates: Coordinates;
  summary: string;
  overview: Overview;
  infrastructure: Infrastructure;
  planning: Planning;
  locationHighlights: LocationHighlights;
  amenities: Amenities;
  masterplan: Masterplan;
  status: Status;
  images: Images;
  seo: SEO;
}
