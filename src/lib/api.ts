import axios, { AxiosInstance, AxiosError } from 'axios';

const API_URL = (import.meta as any).env.VITE_API_URL || 'http://localhost:3000';
const API_BASE_URL = `${API_URL}/api`;

class ApiClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor
    this.client.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        console.error('Request error:', error);
        return Promise.reject(error);
      }
    );

    // Response interceptor
    this.client.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        if (error.response?.status === 401) {
          // Token expired
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          window.location.href = '/';
        }

        if (error.response?.status === 403) {
          console.error('Forbidden:', error.response.data);
        }

        return Promise.reject(error);
      }
    );
  }

  // Auth endpoints
  async register(name: string, email: string, password: string) {
    return this.client.post('/auth/register', { name, email, password });
  }

  async login(email: string, password: string) {
    return this.client.post('/auth/login', { email, password });
  }

  async logout() {
    return this.client.post('/auth/logout');
  }

  async getCurrentUser() {
    return this.client.get('/auth/me');
  }

  async updateProfile(data: any) {
    return this.client.put('/auth/profile', data);
  }

  async changePassword(currentPassword: string, newPassword: string) {
    return this.client.post('/auth/change-password', {
      currentPassword,
      newPassword,
    });
  }

  async refreshToken(refreshToken: string) {
    return this.client.post('/auth/refresh', { refreshToken });
  }

  // Chat endpoints
  async getConversations(page: number = 1, limit: number = 20) {
    return this.client.get('/chat/conversations', { params: { page, limit } });
  }

  async getMessages(conversationId: string, page: number = 1, limit: number = 50) {
    return this.client.get(`/chat/messages/${conversationId}`, { params: { page, limit } });
  }

  async sendMessage(conversationId: string, content: string) {
    return this.client.post('/chat/messages', { conversationId, content });
  }

  async sendToAI(conversationId: string, messages: any[], model: string = 'gpt-4') {
    return this.client.post('/chat/ai', { conversationId, messages, model });
  }

  async deleteMessage(messageId: string) {
    return this.client.delete(`/chat/messages/${messageId}`);
  }

  async markAsRead(conversationId: string) {
    return this.client.put(`/chat/messages/${conversationId}/read`);
  }

  // File endpoints
  async getFiles(page: number = 1, limit: number = 20, search: string = '') {
    return this.client.get('/files', { params: { page, limit, search } });
  }

  async getFile(fileId: string) {
    return this.client.get(`/files/${fileId}`);
  }

  async uploadFile(data: FormData, onProgress?: (progress: number) => void) {
    return this.client.post('/files/upload', data, {
      headers: { 'Content-Type': 'multipart/form-data' },
      onUploadProgress: (progressEvent) => {
        if (onProgress && progressEvent.total) {
          const progress = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          onProgress(progress);
        }
      },
    });
  }

  async updateFile(fileId: string, data: any) {
    return this.client.put(`/files/${fileId}`, data);
  }

  async deleteFile(fileId: string) {
    return this.client.delete(`/files/${fileId}`);
  }

  async shareFile(fileId: string, userId: string, permission: string = 'view') {
    return this.client.post(`/files/${fileId}/share`, { userId, permission });
  }

  async getFileStats() {
    return this.client.get('/files/stats/summary');
  }

  // Team endpoints
  async getTeamMembers(page: number = 1, limit: number = 20, status?: string) {
    return this.client.get('/team/members', { params: { page, limit, status } });
  }

  async getTeamMember(userId: string) {
    return this.client.get(`/team/members/${userId}`);
  }

  async updateTeamMember(userId: string, data: any) {
    return this.client.put(`/team/members/${userId}`, data);
  }

  async inviteTeamMember(email: string, role: string = 'user') {
    return this.client.post('/team/invite', { email, role });
  }

  async getTeamStats() {
    return this.client.get('/team/stats/summary');
  }

  async searchTeamMembers(query: string, limit: number = 10) {
    return this.client.get('/team/search', { params: { q: query, limit } });
  }

  async getTeamMemberStatus(userId: string) {
    return this.client.get(`/team/status/${userId}`);
  }

  // Project endpoints
  async getProjects(page: number = 1, limit: number = 20, status?: string) {
    return this.client.get('/projects', { params: { page, limit, status } });
  }

  async getProject(projectId: string) {
    return this.client.get(`/projects/${projectId}`);
  }

  async createProject(data: any) {
    return this.client.post('/projects', data);
  }

  async updateProject(projectId: string, data: any) {
    return this.client.put(`/projects/${projectId}`, data);
  }

  async deleteProject(projectId: string) {
    return this.client.delete(`/projects/${projectId}`);
  }

  async addProjectMember(projectId: string, userId: string, role: string = 'member') {
    return this.client.post(`/projects/${projectId}/members`, { userId, role });
  }

  async getProjectStats() {
    return this.client.get('/projects/stats/summary');
  }

  // Meeting endpoints
  async getMeetings(page: number = 1, limit: number = 20, status?: string) {
    return this.client.get('/meetings', { params: { page, limit, status } });
  }

  async getMeeting(meetingId: string) {
    return this.client.get(`/meetings/${meetingId}`);
  }

  async createMeeting(data: any) {
    return this.client.post('/meetings', data);
  }

  async updateMeeting(meetingId: string, data: any) {
    return this.client.put(`/meetings/${meetingId}`, data);
  }

  async joinMeeting(meetingId: string) {
    return this.client.post(`/meetings/${meetingId}/join`);
  }

  async leaveMeeting(meetingId: string) {
    return this.client.post(`/meetings/${meetingId}/leave`);
  }

  async getMeetingStats() {
    return this.client.get('/meetings/stats/summary');
  }

  // Analytics endpoints
  async getDashboardMetrics() {
    return this.client.get('/analytics/dashboard');
  }

  async getUserAnalytics() {
    return this.client.get('/analytics/users');
  }

  async getActivityAnalytics() {
    return this.client.get('/analytics/activity');
  }

  async getStorageAnalytics() {
    return this.client.get('/analytics/storage');
  }

  async getProjectAnalytics() {
    return this.client.get('/analytics/projects');
  }

  async getMeetingAnalytics() {
    return this.client.get('/analytics/meetings');
  }

  async getPerformanceMetrics() {
    return this.client.get('/analytics/performance');
  }

  // Health check
  async healthCheck() {
    return this.client.get('/health');
  }
}

export default new ApiClient();
