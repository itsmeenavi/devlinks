// API service for communicating with Hono backend
export interface DevLink {
  id: string;
  title: string;
  url: string;
  createdAt: string;
}

export interface CreateLinkRequest {
  title: string;
  url: string;
}

// For development, use localhost. In production, replace with your Cloudflare Workers URL
const API_BASE_URL = (import.meta as any).env?.VITE_API_URL || 'http://localhost:8787';

class ApiService {
  private async request<T>(endpoint: string, options?: RequestInit): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;

    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
      ...options,
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }

  async getLinks(): Promise<DevLink[]> {
    return this.request<DevLink[]>('/links');
  }

  async createLink(linkData: CreateLinkRequest): Promise<DevLink> {
    return this.request<DevLink>('/links', {
      method: 'POST',
      body: JSON.stringify(linkData),
    });
  }

  async deleteLink(id: string): Promise<void> {
    return this.request<void>(`/links/${id}`, {
      method: 'DELETE',
    });
  }
}

export const apiService = new ApiService();
