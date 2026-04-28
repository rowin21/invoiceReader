import axios from 'axios';
import { ApiResponse } from '../types/invoice';

const API_BASE_URL = '/api'; // Proxy is configured in vite.config.ts

export const uploadInvoice = async (file: File, fileType: string): Promise<ApiResponse> => {
  const formData = new FormData();
  formData.append('file', file); // Field name should be 'file' as per server/src/routes/invoiceRoutes.ts
  formData.append('fileType', fileType);

  try {
    const response = await axios.post<ApiResponse>(`${API_BASE_URL}/extract-invoice`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  } catch (error: any) {
    console.error('API Error:', error);
    return {
      success: false,
      data: {} as any,
      provider: 'none',
      error: error.response?.data?.error || 'Failed to connect to server',
    };
  }
};
