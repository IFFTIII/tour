import apiClient from "../../../services/apiClient";

import type {
  TeamMember,
  TeamApiResponse,
  TeamFilters,
  TeamListResponse,
  TeamPagination,
  CreateTeamMemberPayload,
  UpdateTeamMemberPayload,
} from "../types/team.types";

import type { SocialLinks } from "../types/leadership.types";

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

function normalizeTeamMember(value: unknown): TeamMember {
  if (!isRecord(value)) {
    throw new Error(
      "Invalid team member data received from the server."
    );
  }

  const memberId = value.id ?? value._id;

  if (
    memberId === undefined ||
    memberId === null ||
    String(memberId).trim() === ""
  ) {
    throw new Error(
      "Team member response is missing its ID."
    );
  }

  if (
    typeof value.name !== "string" ||
    typeof value.designation !== "string" ||
    typeof value.biography !== "string" ||
    typeof value.createdAt !== "string" ||
    typeof value.updatedAt !== "string"
  ) {
    throw new Error(
      "Team member response is missing required fields."
    );
  }

  return {
    id: String(memberId),
    name: value.name,
    designation: value.designation,
    department:
      typeof value.department === "string"
        ? value.department
        : null,
    photoUrl:
      typeof value.photoUrl === "string"
        ? value.photoUrl
        : null,
    biography: value.biography,
    email:
      typeof value.email === "string"
        ? value.email
        : null,
    phone:
      typeof value.phone === "string"
        ? value.phone
        : null,
    socialLinks: normalizeSocialLinks(value.socialLinks),
    displayOrder: Number(value.displayOrder ?? 0),
    isPublished: Boolean(value.isPublished),
    createdAt: value.createdAt,
    updatedAt: value.updatedAt,
  };
}

function normalizePagination(value: unknown): TeamPagination {
  if (!isRecord(value)) {
    throw new Error(
      "Invalid team pagination data received from the server."
    );
  }

  return {
    currentPage: Number(value.currentPage ?? 1),
    totalPages: Number(value.totalPages ?? 0),
    totalItems: Number(value.totalItems ?? 0),
    itemsPerPage: Number(value.itemsPerPage ?? 10),
    hasNextPage: Boolean(value.hasNextPage),
    hasPreviousPage: Boolean(value.hasPreviousPage),
  };
}

function normalizeTeamList(value: unknown): TeamListResponse {
  if (!isRecord(value) || !Array.isArray(value.members)) {
    throw new Error(
      "Invalid team list response received from the server."
    );
  }

  return {
    members: value.members.map(normalizeTeamMember),
    pagination: normalizePagination(value.pagination),
  };
}

const teamService = {
  async getPublicTeamMembers(): Promise<TeamMember[]> {
    const response = await apiClient.get<
      TeamApiResponse<unknown>
    >("/team");

    if (!Array.isArray(response.data.data)) {
      throw new Error(
        "Invalid public team response received from the server."
      );
    }

    return response.data.data.map(normalizeTeamMember);
  },

  async getAdminTeamMembers(
    filters?: TeamFilters
  ): Promise<TeamListResponse> {
    const response = await apiClient.get<
      TeamApiResponse<unknown>
    >("/team/admin", {
      params: filters,
    });

    return normalizeTeamList(response.data.data);
  },

  async getTeamMember(
    teamMemberId: string
  ): Promise<TeamMember> {
    const response = await apiClient.get<
      TeamApiResponse<unknown>
    >(
      `/team/admin/${encodeURIComponent(teamMemberId)}`
    );

    return normalizeTeamMember(response.data.data);
  },

  async createTeamMember(
    values: CreateTeamMemberPayload
  ): Promise<TeamMember> {
    const response = await apiClient.post<
      TeamApiResponse<unknown>
    >("/team/admin", values);

    return normalizeTeamMember(response.data.data);
  },

  async updateTeamMember(
    teamMemberId: string,
    values: UpdateTeamMemberPayload
  ): Promise<TeamMember> {
    const response = await apiClient.patch<
      TeamApiResponse<unknown>
    >(
      `/team/admin/${encodeURIComponent(teamMemberId)}`,
      values
    );

    return normalizeTeamMember(response.data.data);
  },

  async uploadTeamMemberPhoto(
    teamMemberId: string,
    file: File
  ): Promise<string> {
    const formData = new FormData();
    formData.append("photo", file);

    const response = await apiClient.put<
      TeamApiResponse<unknown>
    >(
      `/team/admin/${encodeURIComponent(teamMemberId)}/photo`,
      formData
    );

    if (
      !isRecord(response.data.data) ||
      typeof response.data.data.photoUrl !== "string"
    ) {
      throw new Error(
        "The server did not return the uploaded team photo URL."
      );
    }

    return response.data.data.photoUrl;
  },

  async deleteTeamMemberPhoto(
    teamMemberId: string
  ): Promise<void> {
    await apiClient.delete<TeamApiResponse<null>>(
      `/team/admin/${encodeURIComponent(teamMemberId)}/photo`
    );
  },

  async deleteTeamMember(
    teamMemberId: string
  ): Promise<void> {
    await apiClient.delete<TeamApiResponse<null>>(
      `/team/admin/${encodeURIComponent(teamMemberId)}`
    );
  },
};

export default teamService;