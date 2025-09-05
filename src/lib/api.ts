const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || '/api';

class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  private getAuthHeaders() {
    const token = typeof window !== 'undefined' ? localStorage.getItem('agha-access-token') : null;
    return token ? { Authorization: `Bearer ${token}` } : {};
  }

  private async handleResponse(response: Response) {
    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Request failed' }));
      throw new Error(error.message || `HTTP ${response.status}`);
    }
    return response.json();
  }

  async get(endpoint: string) {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeaders(),
      },
    });
    return this.handleResponse(response);
  }

  async post(endpoint: string, data: any) {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeaders(),
      },
      body: JSON.stringify(data),
    });
    return this.handleResponse(response);
  }

  async put(endpoint: string, data: any) {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeaders(),
      },
      body: JSON.stringify(data),
    });
    return this.handleResponse(response);
  }

  async delete(endpoint: string) {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeaders(),
      },
    });
    return this.handleResponse(response);
  }
}

export const apiClient = new ApiClient(API_BASE_URL);

// Auth API
export const authApi = {
  login: (email: string, password: string) =>
    apiClient.post('/auth/login', { email, password }),
  
  register: (data: {
    name: string;
    email: string;
    password: string;
    role?: string;
  }) =>
    apiClient.post('/auth/register', data),
  
  googleLogin: (token: string) =>
    apiClient.post('/auth/google', { token }),
  
  refreshToken: (refreshToken: string) =>
    apiClient.post('/auth/refresh', { refreshToken }),
  
  me: () => apiClient.get('/auth/me'),
  
  logout: () => apiClient.post('/auth/logout', {}),

  updateProfile: (data: any) => apiClient.put('/auth/profile', data),
};

// Courses API
export const coursesApi = {
  getAll: (params?: {
    search?: string;
    language?: string;
    tags?: string[];
    published?: boolean;
    page?: number;
    limit?: number;
  }) => {
    const searchParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          if (Array.isArray(value)) {
            value.forEach(v => searchParams.append(key, v));
          } else {
            searchParams.append(key, value.toString());
          }
        }
      });
    }
    return apiClient.get(`/courses?${searchParams.toString()}`);
  },
  
  getById: (id: string) => apiClient.get(`/courses/${id}`),
  
  create: (data: any) => apiClient.post('/courses', data),
  
  update: (id: string, data: any) => apiClient.put(`/courses/${id}`, data),
  
  delete: (id: string) => apiClient.delete(`/courses/${id}`),

  getLessons: (courseId: string) => apiClient.get(`/courses/${courseId}/lessons`),
  
  createLesson: (courseId: string, data: any) => apiClient.post(`/courses/${courseId}/lessons`, data),
  
  updateLesson: (courseId: string, lessonId: string, data: any) => 
    apiClient.put(`/courses/${courseId}/lessons/${lessonId}`, data),
  
  markLessonComplete: (courseId: string, lessonId: string) =>
    apiClient.post(`/courses/${courseId}/lessons/${lessonId}/complete`, {}),
};

// Programs API
export const programsApi = {
  getMemberPrograms: () => apiClient.get('/programs/member'),
  
  createProgram: (data: {
    courseId?: string;
    workoutTemplateId?: string;
    nutritionTemplateId?: string;
    customNotes?: string;
  }) => apiClient.post('/programs', data),
  
  updateProgram: (id: string, data: any) => apiClient.put(`/programs/${id}`, data),
  
  getWorkoutTemplates: (params?: {
    goal?: string;
    experienceLevel?: string;
    equipment?: string;
  }) => {
    const searchParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value) searchParams.append(key, value);
      });
    }
    return apiClient.get(`/templates/workout?${searchParams.toString()}`);
  },
  
  getNutritionTemplates: (params?: {
    goal?: string;
    calorieRange?: string;
  }) => {
    const searchParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value) searchParams.append(key, value);
      });
    }
    return apiClient.get(`/templates/nutrition?${searchParams.toString()}`);
  },
};

// Progress API
export const progressApi = {
  getLogs: (params?: { startDate?: string; endDate?: string }) => {
    const searchParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value) searchParams.append(key, value);
      });
    }
    return apiClient.get(`/progress?${searchParams.toString()}`);
  },
  
  createLog: (data: {
    weight?: number;
    photos?: string[];
    notes?: string;
  }) => apiClient.post('/progress', data),
  
  updateLog: (id: string, data: any) => apiClient.put(`/progress/${id}`, data),
  
  deleteLog: (id: string) => apiClient.delete(`/progress/${id}`),
};

// Meetings API
export const meetingsApi = {
  getAll: (params?: {
    status?: string;
    upcoming?: boolean;
    page?: number;
    limit?: number;
  }) => {
    const searchParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          searchParams.append(key, value.toString());
        }
      });
    }
    return apiClient.get(`/meetings?${searchParams.toString()}`);
  },
  
  getById: (id: string) => apiClient.get(`/meetings/${id}`),
  
  book: (data: {
    coachId: string;
    startTime: Date;
    endTime: Date;
    title: string;
    description?: string;
  }) => apiClient.post('/meetings', data),
  
  update: (id: string, data: any) => apiClient.put(`/meetings/${id}`, data),
  
  cancel: (id: string) => apiClient.delete(`/meetings/${id}`),
  
  getCoachAvailability: (coachId: string, date: string) =>
    apiClient.get(`/meetings/coaches/${coachId}/availability?date=${date}`),
};

// Community API
export const communityApi = {
  getPosts: (params?: {
    language?: string;
    tags?: string[];
    page?: number;
    limit?: number;
  }) => {
    const searchParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          if (Array.isArray(value)) {
            value.forEach(v => searchParams.append(key, v));
          } else {
            searchParams.append(key, value.toString());
          }
        }
      });
    }
    return apiClient.get(`/community/posts?${searchParams.toString()}`);
  },
  
  createPost: (data: {
    title: string;
    content: string;
    language: string;
    tags?: string[];
  }) => apiClient.post('/community/posts', data),
  
  updatePost: (id: string, data: any) => apiClient.put(`/community/posts/${id}`, data),
  
  deletePost: (id: string) => apiClient.delete(`/community/posts/${id}`),
  
  getComments: (postId: string) => apiClient.get(`/community/posts/${postId}/comments`),
  
  createComment: (postId: string, data: { content: string }) =>
    apiClient.post(`/community/posts/${postId}/comments`, data),
  
  reportPost: (postId: string, reason: string) =>
    apiClient.post(`/community/posts/${postId}/report`, { reason }),
};

// Challenges API
export const challengesApi = {
  getAll: (params?: { active?: boolean }) => {
    const searchParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          searchParams.append(key, value.toString());
        }
      });
    }
    return apiClient.get(`/challenges?${searchParams.toString()}`);
  },
  
  getById: (id: string) => apiClient.get(`/challenges/${id}`),
  
  enroll: (id: string) => apiClient.post(`/challenges/${id}/enroll`, {}),
  
  getLeaderboard: (id: string) => apiClient.get(`/challenges/${id}/leaderboard`),
  
  updateProgress: (id: string, points: number) =>
    apiClient.post(`/challenges/${id}/progress`, { points }),
};