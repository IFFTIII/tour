export interface Destination {
  id: string;
  _id?: string;
  name: string;
  slug: string;
  country: string;
  region?: string;
  shortDescription: string;
  description: string;
  coverImage: string | null;
  gallery: string[];
  highlights: string[];
  bestTimeToVisit?: string;
  travelInformation?: string;
  isFeatured: boolean;
  isActive: boolean;
}

export interface RelatedPackage {
  id: string;
  _id?: string;
  name: string;
  destination: string;
  shortSummary: string;
  price: number;
  currency: "PKR" | "USD" | "EUR";
  image: string | null;
  departureDate: string;
  endDate: string;
  isActive: boolean;
}

export interface DestinationListData {
  destinations: Destination[];
  pagination?: {
    currentPage: number;
    totalPages: number;
    totalItems: number;
    limit: number;
  };
}

export interface DestinationDetailsData {
  destination: Destination;
  relatedPackages: RelatedPackage[];
}