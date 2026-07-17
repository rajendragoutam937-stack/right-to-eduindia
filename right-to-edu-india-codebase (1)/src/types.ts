export type UserRole = 'teacher' | 'student' | 'others';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl?: string;
}

export interface Attachment {
  type: 'text' | 'video' | 'image' | 'pdf' | 'ppt' | 'link';
  name: string;
  url: string;
}

export interface Assignment {
  id: string;
  title: string;
  description: string;
  teacherId: string;
  teacherName: string;
  createdAt: string;
  dueDate?: string;
  attachments: Attachment[];
}

export interface Submission {
  id: string;
  assignmentId: string;
  assignmentTitle: string;
  studentId: string;
  studentName: string;
  studentEmail: string;
  submittedAt: string;
  content: string;
  links: Attachment[];
  status: 'submitted' | 'graded' | 'reviewed';
  grade?: string;
  feedback?: string;
}