export type UserRole = 'USER' | 'HR' | 'ADMIN';
export type UserStatus = 'PENDING' | 'APPROVED' | 'REJECTED' | 'SUSPENDED';
export type ApplicationStatus = 'Applied' | 'Shortlisted' | 'Interview' | 'Selected' | 'Rejected' | 'Withdrawn';

export interface UserProfile {
  id?: number;
  full_name: string;
  phone?: string;
  college?: string;
  degree?: string;
  branch?: string;
  graduation_year?: number;
  cgpa?: number;
  bio?: string;
  linkedin_url?: string;
  github_url?: string;
  resume_url?: string;
  target_career_id?: number;
  target_career_name?: string;
  readiness_score?: number;
  completion_percentage?: number;
}

export interface HRProfile {
  full_name: string;
  company_name: string;
  company_website?: string;
  designation?: string;
  company_size?: string;
  location?: string;
}

export interface User {
  id: number;
  email: string;
  role: UserRole;
  status: UserStatus;
  is_active: boolean;
  full_name?: string;
  profile?: UserProfile;
  hr_profile?: HRProfile;
}

export interface Skill {
  id: number;
  name: string;
  category: string;
  proficiency_level?: string;
  user_level?: string;
  required_level?: string;
}

export interface Career {
  id: number;
  title: string;
  category: string;
  description: string;
  salary_range: string;
  outlook: string;
  image_url?: string;
  required_skills?: Skill[] | string[];
  match_percentage?: number;
  missing_skills?: Skill[];
}

export interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  employment_type: string;
  experience_required: string;
  qualification: string;
  salary_range: string;
  description: string;
  skills: Skill[];
  is_active?: boolean;
  created_at?: string;
}

export interface Application {
  id: number;
  job_id: number;
  job_title?: string;
  company?: string;
  location?: string;
  salary_range?: string;
  user_id?: number;
  candidate_name?: string;
  candidate_profile?: UserProfile;
  status: ApplicationStatus;
  match_score: number;
  cover_note?: string;
  applied_at: string;
  updated_at?: string;
}

export interface AssessmentQuestion {
  id: number;
  question_text: string;
  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;
}

export interface Assessment {
  id: number;
  title: string;
  category: string;
  duration_minutes: number;
  target_career_id?: number;
  target_career_title?: string;
  passing_score: number;
  question_count?: number;
  questions?: AssessmentQuestion[];
}

export interface LearningResource {
  id: number;
  title: string;
  provider: string;
  url: string;
  resource_type: string;
  difficulty: string;
  skill_name?: string;
}

export interface NotificationItem {
  id: number;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'alert';
  is_read: boolean;
  created_at: string;
}

export interface AuditLog {
  id: number;
  action: string;
  target_entity: string;
  details: string;
  timestamp: string;
  user_email: string;
}
