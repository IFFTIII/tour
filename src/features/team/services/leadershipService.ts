import apiClient from "../../../services/apiClient";

import type {
  Leadership,
  LeadershipApiResponse,
  CreateLeadershipPayload,
  UpdateLeadershipPayload,
  SocialLinks,
} from "../types/leadership.types";

function isRecord(
  value: unknown
): value is Record<string, unknown> {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  );
}

function normalizeSocialLinks(value: unknown): SocialLinks {
  if (!isRecord(value)) return {};

  return {
    facebook:
      typeof value.facebook === "string" ? value.facebook : null,
    instagram:
      typeof value.instagram === "string" ? value.instagram : null,
    linkedin:
      typeof value.linkedin === "string" ? value.linkedin : null,
    twitter:
      typeof value.twitter === "string" ? value.twitter : null,
    youtube:
      typeof value.youtube === "string" ? value.youtube : null,
    whatsapp:
      typeof value.whatsapp === "string" ? value.whatsapp : null,
    website:
      typeof value.website === "string" ? value.website : null,
  };
}

function normalizeLeadership(
  value: unknown
): Leadership | null {
  if (value === null || value === undefined) return null;

  if (!isRecord(value)) {
    throw new Error(
      "Invalid leadership profile received from the server."
    );
  }

  const profileId = value.id ?? value._id;

  if (
    profileId === undefined ||
    profileId === null ||
    String(profileId).trim() === ""
  ) {
    throw new Error(
      "Leadership profile response is missing its ID."
    );
  }

  if (
    typeof value.name !== "string" ||
    typeof value.biography !== "string" ||
    typeof value.createdAt !== "string" ||
    typeof value.updatedAt !== "string"
  ) {
    throw new Error(
      "Leadership profile response is missing required fields."
    );
  }

  return {
    id: String(profileId),
    profileKey: "ceo-founder",
    name: value.name,
    designation: "CEO & Founder",
    photoUrl:
      typeof value.photoUrl === "string"
        ? value.photoUrl
        : null,
    biography: value.biography,
    message:
      typeof value.message === "string"
        ? value.message
        : null,
    email:
      typeof value.email === "string"
        ? value.email
        : null,
    phone:
      typeof value.phone === "string"
        ? value.phone
        : null,
    socialLinks: normalizeSocialLinks(value.socialLinks),
    isPublished: Boolean(value.isPublished),
    createdAt: value.createdAt,
    updatedAt: value.updatedAt,
  };
}

const leadershipService = {
  async getPublicLeadership(): Promise<Leadership | null> {
    const response = await apiClient.get<
      LeadershipApiResponse<unknown>
    >("/leadership");

    return normalizeLeadership(response.data.data);
  },

  async getAdminLeadership(): Promise<Leadership | null> {
    const response = await apiClient.get<
      LeadershipApiResponse<unknown>
    >("/leadership/admin");

    return normalizeLeadership(response.data.data);
  },

  async upsertLeadership(
    values: CreateLeadershipPayload
  ): Promise<Leadership> {
    const response = await apiClient.put<
      LeadershipApiResponse<unknown>
    >("/leadership/admin", values);

    const leadership = normalizeLeadership(response.data.data);

    if (!leadership) {
      throw new Error(
        "The server did not return the saved leadership profile."
      );
    }

    return leadership;
  },

  async updateLeadership(
    values: UpdateLeadershipPayload
  ): Promise<Leadership> {
    const response = await apiClient.patch<
      LeadershipApiResponse<unknown>
    >("/leadership/admin", values);

    const leadership = normalizeLeadership(response.data.data);

    if (!leadership) {
      throw new Error(
        "The server did not return the updated leadership profile."
      );
    }

    return leadership;
  },

  async uploadLeadershipPhoto(file: File): Promise<string> {
    const formData = new FormData();
    formData.append("photo", file);

    const response = await apiClient.put<
      LeadershipApiResponse<unknown>
    >("/leadership/admin/photo", formData);

    if (
      !isRecord(response.data.data) ||
      typeof response.data.data.photoUrl !== "string"
    ) {
      throw new Error(
        "The server did not return the uploaded leadership photo URL."
      );
    }

    return response.data.data.photoUrl;
  },

  async deleteLeadershipPhoto(): Promise<void> {
    await apiClient.delete<
      LeadershipApiResponse<null>
    >("/leadership/admin/photo");
  },
};

export default leadershipService;