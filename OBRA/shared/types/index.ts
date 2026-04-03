// Tipos compartilhados para o projeto OBRA

export type UserRole = 'engineer' | 'owner' | 'master';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  created_at: string;
}

export interface Work {
  id: string;
  name: string;
  address: string;
  status: 'planning' | 'in_progress' | 'on_hold' | 'completed';
  start_date: string;
  expected_end_date: string;
  created_at: string;
}

export interface Task {
  id: string;
  work_id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  scheduled_date: string;
  estimated_hours: number;
  actual_hours?: number;
  progress_percent: number;
  assigned_to?: User;
  restrictions: Restriction[];
  created_at: string;
}

export type TaskStatus = 'pending' | 'blocked' | 'in_progress' | 'completed';

export interface Restriction {
  id: string;
  task_id: string;
  type: RestrictionType;
  description: string;
  resolved: boolean;
  resolved_by?: User;
  resolved_at?: string;
  created_at: string;
}

export type RestrictionType = 'material' | 'project' | 'labor' | 'weather' | 'equipment';

export interface Document {
  id: string;
  work_id: string;
  title: string;
  document_type: DocumentType;
  version: string;
  description?: string;
  file_url: string;
  thumbnail_url?: string;
  status: DocumentStatus;
  approved_at?: string;
  created_at: string;
}

export type DocumentType = 
  | 'architectural_plan'
  | 'structural_plan'
  | 'electrical_plan'
  | 'hydraulic_plan'
  | 'budget_detail'
  | '3d_model_lod200'
  | '3d_model_lod300';

export type DocumentStatus = 'active' | 'archived' | 'superseded' | 'pending_approval';

export interface FeedActivity {
  id: string;
  type: ActivityType;
  title: string;
  description: string;
  work_id: string;
  actor: User;
  created_at: string;
  metadata: Record<string, any>;
}

export type ActivityType = 'task' | 'document' | 'cost' | 'alert';

export interface CostAlert {
  id: string;
  work_id: string;
  item_name: string;
  budgeted_amount: number;
  actual_amount: number;
  deviation_percent: number;
  threshold_exceeded: boolean;
  created_at: string;
}

export interface AuthenticationResponse {
  user: User;
  token: string;
  expires_in?: number;
}
