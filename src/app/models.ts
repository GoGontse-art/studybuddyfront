export type Priority = 'Low' | 'Medium' | 'High';

export interface Subject {
  id: number;
  name: string;
  color: string;
}

export interface StudyTask {
  id: number;
  title: string;
  description?: string | null;
  deadline: string;
  priority: Priority;
  isCompleted: boolean;
  completedAt?: string | null;
  subjectId: number;
  subject?: Subject | null;
}

export interface TaskPayload {
  title: string;
  description: string;
  deadline: string;
  priority: Priority;
  subjectId: number;
}

export interface StudyTest {
  id: number;
  title: string;
  testDate: string;
  subjectId: number;
  subject?: Subject | null;
}

export interface TestPayload {
  title: string;
  testDate: string;
  subjectId: number;
}

export interface SubjectProgress {
  subjectId: number;
  name: string;
  color: string;
  total: number;
  completed: number;
}

export interface Dashboard {
  total: number;
  completed: number;
  pending: number;
  overdue: number;
  percentComplete: number;
  bySubject: SubjectProgress[];
  dueSoon: StudyTask[];
  nextTest: StudyTest | null;
}