export enum TaskPriority {
  Low = 'Low',
  Medium = 'Medium',
  High = 'High',
}

export enum TaskFilter {
  All = 'all',
  Pending = 'pending',
  Completed = 'completed',
}

export enum TaskSort {
  DueDate = 'date',
  Priority = 'priority',
  Newest = 'newest',
}

export interface StudyTask {
  id: string;
  subject: string;
  description: string;
  date: string; // YYYY-MM-DD
  priority: TaskPriority;
  completed: boolean;
  createdAt: number;
}

export interface TaskFormValues {
  subject: string;
  description: string;
  date: string;
  priority: TaskPriority;
}

export interface TaskValidationErrors {
  subject?: string;
  description?: string;
  date?: string;
  priority?: string;
}
