import axios from 'axios';
import {
  mockCurrentUser,
  mockHRUser,
  mockAdminUser,
  mockUserSkills,
  mockCareers,
  mockJobs,
  mockApplications,
  mockAssessments,
  mockNotifications,
  mockAuditLogs,
  mockHRApplicantsList,
  mockHRPendingApprovals
} from '../mock/mockData';

const API_BASE_URL = 'http://localhost:8000/api';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 3000,
});

// Intercept requests to attach JWT access token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Intercept responses for offline fallback
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    
    // If backend is offline or network fails, provide mock fallback
    if (!error.response || error.code === 'ERR_NETWORK' || error.code === 'ECONNABORTED') {
      const url = originalRequest?.url || '';
      
      // Auth endpoints
      if (url.includes('/auth/login')) {
        const payload = JSON.parse(originalRequest.data || '{}');
        let selectedUser = mockCurrentUser;
        if (payload.email?.includes('hr')) selectedUser = mockHRUser;
        if (payload.email?.includes('admin')) selectedUser = mockAdminUser;
        return {
          data: {
            access_token: 'mock_jwt_token_2026',
            user: selectedUser
          }
        };
      }
      
      if (url.includes('/auth/me')) {
        const savedUser = localStorage.getItem('user');
        const userObj = savedUser ? JSON.parse(savedUser) : mockCurrentUser;
        return { data: { success: true, data: userObj } };
      }

      if (url.includes('/auth/register')) {
        return { data: { message: 'Registration successful! Demo account ready.' } };
      }

      // User endpoints
      if (url.includes('/users/me/profile')) {
        return {
          data: {
            success: true,
            data: {
              profile: mockCurrentUser.profile,
              skills: mockUserSkills
            }
          }
        };
      }

      if (url.includes('/recommendations')) {
        return {
          data: {
            success: true,
            data: {
              primary_recommendation: mockCareers[0],
              alternative_recommendations: mockCareers.slice(1, 4),
              learning_roadmap: [
                { id: 1, provider: 'Coursera', title: 'Full Stack Web Development with React & Spring Boot', url: 'https://coursera.org', skill_name: 'React & Java' },
                { id: 2, provider: 'Udemy', title: 'Data Structures & Algorithms Masterclass', url: 'https://udemy.com', skill_name: 'DSA' },
                { id: 3, provider: 'AWS Skill Builder', title: 'AWS Certified Cloud Practitioner Essentials', url: 'https://aws.amazon.com', skill_name: 'AWS Cloud' }
              ]
            }
          }
        };
      }

      if (url.includes('/applications/my') || url.includes('/applications')) {
        return { data: { success: true, data: mockApplications } };
      }

      if (url.includes('/assessments')) {
        return { data: { success: true, data: mockAssessments } };
      }

      if (url.includes('/careers')) {
        return { data: { success: true, data: mockCareers } };
      }

      if (url.includes('/jobs')) {
        return { data: { success: true, data: mockJobs } };
      }

      if (url.includes('/notifications')) {
        return { data: { success: true, data: mockNotifications } };
      }

      if (url.includes('/audit-logs')) {
        return { data: { success: true, data: mockAuditLogs } };
      }

      if (url.includes('/hr/candidates')) {
        return { data: { success: true, data: mockHRApplicantsList } };
      }

      if (url.includes('/admin/hr-approvals')) {
        return { data: { success: true, data: mockHRPendingApprovals } };
      }

      // Default fallback envelope
      return { data: { success: true, data: [] } };
    }

    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
    return Promise.reject(error);
  }
);
