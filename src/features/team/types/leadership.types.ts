export interface SocialLinks {
  facebook?: string | null;
  instagram?: string | null;
  linkedin?: string | null;
  twitter?: string | null;
  youtube?: string | null;
  whatsapp?: string | null;
  website?: string | null;
}

export interface Leadership {
  id: string;
  profileKey: "ceo-founder";
  name: string;
  designation: "CEO & Founder";
  photoUrl: string | null;
  biography: string;
  message: string | null;
  email: string | null;
  phone: string | null;
  socialLinks: SocialLinks;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface LeadershipFormValues {
  name: string;
  photoUrl?: string | null;
  biography: string;
  message?: string | null;
  email?: string | null;
  phone?: string | null;
  socialLinks?: SocialLinks;
  isPublished?: boolean;
}

export type CreateLeadershipPayload = LeadershipFormValues;

export type UpdateLeadershipPayload =
  Partial<LeadershipFormValues>;

export interface LeadershipApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}