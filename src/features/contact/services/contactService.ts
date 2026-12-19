import apiClient from "../../../services/apiClient";
import type { ApiResponse } from "../../../services/api.types";

export interface ContactInquiryInput {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

interface ContactInquiryResult {
  id?: string;
  reference?: string;
}

export const submitContactInquiry = async (
  input: ContactInquiryInput
): Promise<ContactInquiryResult> => {
  const response = await apiClient.post<
    ApiResponse<ContactInquiryResult>
  >("/contact/inquiries", input);

  return response.data.data;
};