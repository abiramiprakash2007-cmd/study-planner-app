import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import {
  StudyTask,
  TaskFormValues,
  TaskPriority,
  TaskValidationErrors,
} from '../types/task';
import { validateTaskInput } from '../utils/tasks';

interface EditTaskModalProps {
  task: StudyTask | null;
  onSave: (taskId: string, updated: TaskFormValues) => void;
  onClose: () => void;
}

const PRIORITY_OPTIONS: { value: TaskPriority; label: string }[] = [
  { value: TaskPriority.Low, label: 'Low' },
  { value: TaskPriority.Medium, label: 'Medium' },
  { value: TaskPriority.High, label: 'High' },
];

export function EditTaskModal({ task, onSave, onClose }: EditTaskModalProps) {
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [priority, setPriority] = useState<TaskPriority>(TaskPriority.Medium);
  const [errors, setErrors] = useState<TaskValidationErrors>({});

  useEffect(() => {
    if (task) {
      setSubject(task.subject);
      setDescription(task.description);
      setDate(task.date);
      setPriority(task.priority);
      setErrors({});
    }
  }, [task]);

  useEffect(() => {
    if (!task) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [task, onClose]);

  if (!task) return null;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const values: TaskFormValues = {
      subject,
      description,
      date,
      priority,
    };

    const validationErrors = validateTaskInput(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onSave(task.id, {
      subject: subject.trim(),
      description: description.trim(),
      date,
      priority,
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-task-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-[1px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg bg-white border border-slate-200 rounded-xl shadow-lg p-6">
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <h2
              id="edit-task-title"
              className="font-display text-lg font-semibold text-slate-900"
            >
              Edit Study Task
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Update the subject, description, date, or priority level.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close edit dialog"
            className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors min-w-[40px] min-h-[40px] flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div>
            <label
              htmlFor="edit-task-subject"
              className="block text-sm font-medium text-slate-800 mb-1.5"
            >
              Subject Name <span className="text-red-600">*</span>
            </label>
            <input
              id="edit-task-subject"
              type="text"
              maxLength={60}
              autoFocus
              value={subject}
              onChange={(e) => {
                setSubject(e.target.value);
                if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
              }}
              aria-invalid={Boolean(errors.subject)}
              className={`w-full min-h-[44px] px-3.5 py-2 text-sm text-slate-900 bg-white border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 ${
                errors.subject ? 'border-red-500' : 'border-slate-300'
              }`}
            />
            {errors.subject && (
              <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                {errors.subject}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="edit-task-description"
              className="block text-sm font-medium text-slate-800 mb-1.5"
            >
              Task Description <span className="text-red-600">*</span>
            </label>
            <textarea
              id="edit-task-description"
              rows={3}
              maxLength={240}
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                if (errors.description) {
                  setErrors((prev) => ({ ...prev, description: undefined }));
                }
              }}
              aria-invalid={Boolean(errors.description)}
              className={`w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 resize-y ${
                errors.description ? 'border-red-500' : 'border-slate-300'
              }`}
            />
            {errors.description && (
              <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                {errors.description}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="edit-task-date"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                Study Date <span className="text-red-600">*</span>
              </label>
              <input
                id="edit-task-date"
                type="date"
                value={date}
                onChange={(e) => {
                  setDate(e.target.value);
                  if (errors.date) setErrors((prev) => ({ ...prev, date: undefined }));
                }}
                aria-invalid={Boolean(errors.date)}
                className={`w-full min-h-[44px] px-3.5 py-2 text-sm text-slate-900 font-mono tabular-nums bg-white border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 ${
                  errors.date ? 'border-red-500' : 'border-slate-300'
                }`}
              />
              {errors.date && (
                <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                  {errors.date}
                </p>
              )}
            </div>

            <div>
              <span
                id="edit-priority-label"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                Priority <span className="text-red-600">*</span>
              </span>
              <div
                role="radiogroup"
                aria-labelledby="edit-priority-label"
                className="grid grid-cols-3 gap-1 p-1 bg-slate-100 border border-slate-200 rounded-lg min-h-[44px]"
              >
                {PRIORITY_OPTIONS.map((option) => {
                  const isSelected = priority === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => setPriority(option.value)}
                      className={`px-2 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isSelected
                          ? 'bg-white text-slate-900 shadow-xs border border-slate-200/80'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="pt-3 flex items-center justify-end gap-3 border-t border-slate-200">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="min-h-[44px] px-5 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
