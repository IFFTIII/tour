export interface Destination {
  id: string;
  _id?: string;
  name: string;
  slug: string;
  region?: string;
  country?: string;
  shortDescription: string;
  description: string;
  coverImage: string | null;
  gallery: string[];
  highlights: string[];
  bestTimeToVisit?: string;
  travelInformation?: string;
  isFeatured: boolean;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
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

export interface DestinationPagination {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  limit: number;
  hasNextPage?: boolean;
  hasPreviousPage?: boolean;
}

export interface DestinationListData {
  destinations: Destination[];
  pagination?: DestinationPagination;
}

export interface DestinationDetailsData {
  destination: Destination;
  relatedPackages: RelatedPackage[];
}