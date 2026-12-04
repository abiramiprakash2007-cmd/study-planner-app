import {
  StudyTask,
  TaskFormValues,
  TaskPriority,
  TaskSort,
  TaskValidationErrors,
} from '../types/task';

const STORAGE_KEY = 'studydesk_tasks_v1';

export function getLocalDateString(offsetDays = 0): string {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatReadableDate(dateStr: string): string {
  const parts = dateStr.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) {
    return dateStr;
  }
  const [year, month, day] = parts;
  const date = new Date(year, month - 1, day);
  const today = getLocalDateString(0);
  const tomorrow = getLocalDateString(1);

  if (dateStr === today) {
    return `Today, ${date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`;
  }
  if (dateStr === tomorrow) {
    return `Tomorrow, ${date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`;
  }

  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function isTaskOverdue(task: StudyTask): boolean {
  if (task.completed) return false;
  return task.date < getLocalDateString(0);
}

export function validateTaskInput(values: TaskFormValues): TaskValidationErrors {
  const errors: TaskValidationErrors = {};
  const trimmedSubject = values.subject.trim();
  const trimmedDescription = values.description.trim();

  if (!trimmedSubject) {
    errors.subject = 'Please enter a subject name.';
  } else if (trimmedSubject.length < 2) {
    errors.subject = 'Subject name must be at least 2 characters.';
  } else if (trimmedSubject.length > 60) {
    errors.subject = 'Subject name must be 60 characters or fewer.';
  }

  if (!trimmedDescription) {
    errors.description = 'Please enter a task description.';
  } else if (trimmedDescription.length < 3) {
    errors.description = 'Description must be at least 3 characters.';
  } else if (trimmedDescription.length > 240) {
    errors.description = 'Description must be 240 characters or fewer.';
  }

  if (!values.date) {
    errors.date = 'Please select a due date.';
  } else if (!/^\d{4}-\d{2}-\d{2}$/.test(values.date)) {
    errors.date = 'Please enter a valid date.';
  }

  if (!Object.values(TaskPriority).includes(values.priority)) {
    errors.priority = 'Please select a valid priority level.';
  }

  return errors;
}

export function loadTasksFromStorage(): StudyTask[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    return parsed.filter((item): item is StudyTask => {
      if (typeof item !== 'object' || item === null) return false;
      const candidate = item as Record<string, unknown>;
      return (
        typeof candidate.id === 'string' &&
        typeof candidate.subject === 'string' &&
        typeof candidate.description === 'string' &&
        typeof candidate.date === 'string' &&
        typeof candidate.completed === 'boolean' &&
        typeof candidate.createdAt === 'number' &&
        Object.values(TaskPriority).includes(candidate.priority as TaskPriority)
      );
    });
  } catch {
    return [];
  }
}

export function saveTasksToStorage(tasks: StudyTask[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    // Ignore storage quota or private browsing errors gracefully
  }
}

export function createTaskId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `task_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

const PRIORITY_WEIGHT: Record<TaskPriority, number> = {
  [TaskPriority.High]: 3,
  [TaskPriority.Medium]: 2,
  [TaskPriority.Low]: 1,
};

export function sortStudyTasks(tasks: StudyTask[], sortBy: TaskSort): StudyTask[] {
  return [...tasks].sort((a, b) => {
    if (sortBy === TaskSort.DueDate) {
      if (a.date !== b.date) return a.date.localeCompare(b.date);
      const priorityDiff = PRIORITY_WEIGHT[b.priority] - PRIORITY_WEIGHT[a.priority];
      if (priorityDiff !== 0) return priorityDiff;
      return b.createdAt - a.createdAt;
    }

    if (sortBy === TaskSort.Priority) {
      const priorityDiff = PRIORITY_WEIGHT[b.priority] - PRIORITY_WEIGHT[a.priority];
      if (priorityDiff !== 0) return priorityDiff;
      if (a.date !== b.date) return a.date.localeCompare(b.date);
      return b.createdAt - a.createdAt;
    }

    return b.createdAt - a.createdAt;
  });
}

export function buildSampleTasks(): StudyTask[] {
  const now = Date.now();
  return [
    {
      id: createTaskId(),
      subject: 'Calculus II',
      description: 'Complete integration by parts practice set (Problems 1–18)',
      date: getLocalDateString(0),
      priority: TaskPriority.High,
      completed: false,
      createdAt: now - 3000,
    },
    {
      id: createTaskId(),
      subject: 'Molecular Biology',
      description: 'Summarize Chapter 7 lecture notes and review DNA replication steps',
      date: getLocalDateString(1),
      priority: TaskPriority.Medium,
      completed: false,
      createdAt: now - 2000,
    },
    {
      id: createTaskId(),
      subject: 'World History',
      description: 'Outline thesis statement and three primary sources for essay draft',
      date: getLocalDateString(2),
      priority: TaskPriority.Low,
      completed: true,
      createdAt: now - 1000,
    },
  ];
}
