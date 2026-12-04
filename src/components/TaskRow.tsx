import { Check, Pencil, Trash2, AlertCircle, Flag } from 'lucide-react';
import { StudyTask, TaskPriority } from '../types/task';
import { formatReadableDate, isTaskOverdue } from '../utils/tasks';

interface TaskRowProps {
  task: StudyTask;
  onToggleComplete: (taskId: string) => void;
  onEdit: (task: StudyTask) => void;
  onDelete: (taskId: string) => void;
}

const PRIORITY_TEXT_CLASS: Record<TaskPriority, string> = {
  [TaskPriority.High]: 'text-red-700 font-semibold',
  [TaskPriority.Medium]: 'text-amber-700 font-medium',
  [TaskPriority.Low]: 'text-slate-600 font-medium',
};

export function TaskRow({
  task,
  onToggleComplete,
  onEdit,
  onDelete,
}: TaskRowProps) {
  const overdue = isTaskOverdue(task);

  return (
    <li className="px-5 py-4 hover:bg-slate-50/70 transition-colors">
      <div className="flex items-start gap-3.5">
        <button
          type="button"
          onClick={() => onToggleComplete(task.id)}
          aria-pressed={task.completed}
          aria-label={
            task.completed
              ? `Mark "${task.subject}" task as pending`
              : `Mark "${task.subject}" task as completed`
          }
          className="mt-0.5 min-w-[44px] min-h-[44px] -ml-2 flex items-center justify-center rounded-lg focus-visible:outline-2 focus-visible:outline-indigo-600 cursor-pointer shrink-0 group"
        >
          <span
            className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${
              task.completed
                ? 'bg-emerald-600 border-emerald-600 text-white'
                : 'bg-white border-slate-300 group-hover:border-indigo-500 text-transparent'
            }`}
          >
            <Check className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
          </span>
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-600">
            <span
              className={`font-semibold ${
                task.completed ? 'text-slate-500' : 'text-slate-900'
              }`}
            >
              {task.subject}
            </span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span
              className={`font-mono tabular-nums ${
                overdue ? 'text-red-700 font-medium' : 'text-slate-600'
              }`}
            >
              {formatReadableDate(task.date)}
            </span>
            {overdue && (
              <>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span className="inline-flex items-center gap-1 text-red-700 font-semibold">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Overdue</span>
                </span>
              </>
            )}
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span
              className={`inline-flex items-center gap-1 ${PRIORITY_TEXT_CLASS[task.priority]}`}
            >
              <Flag className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span>{task.priority} Priority</span>
            </span>
            {task.completed && (
              <>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span className="text-emerald-700 font-medium">Completed</span>
              </>
            )}
          </div>

          <p
            className={`mt-1.5 text-sm leading-relaxed break-words ${
              task.completed ? 'line-through text-slate-400' : 'text-slate-800'
            }`}
          >
            {task.description}
          </p>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => onEdit(task)}
            aria-label={`Edit "${task.subject}" task`}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 text-xs font-medium text-slate-700 hover:text-indigo-700 hover:bg-indigo-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-indigo-600"
          >
            <Pencil className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">Edit</span>
          </button>

          <button
            type="button"
            onClick={() => onDelete(task.id)}
            aria-label={`Delete "${task.subject}" task`}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-red-600"
          >
            <Trash2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">Delete</span>
          </button>
        </div>
      </div>
    </li>
  );
}
