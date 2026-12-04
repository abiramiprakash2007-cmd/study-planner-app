import React, { useState } from 'react';
import { RotateCcw, Plus } from 'lucide-react';
import { TaskFormValues, TaskPriority, TaskValidationErrors } from '../types/task';
import { getLocalDateString, validateTaskInput } from '../utils/tasks';

interface TaskFormProps {
  subjectInputRef: React.RefObject<HTMLInputElement | null>;
  onAddTask: (values: TaskFormValues) => void;
}

const PRIORITY_OPTIONS: { value: TaskPriority; label: string }[] = [
  { value: TaskPriority.Low, label: 'Low' },
  { value: TaskPriority.Medium, label: 'Medium' },
  { value: TaskPriority.High, label: 'High' },
];

export function TaskForm({ subjectInputRef, onAddTask }: TaskFormProps) {
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(() => getLocalDateString(0));
  const [priority, setPriority] = useState<TaskPriority>(TaskPriority.Medium);
  const [errors, setErrors] = useState<TaskValidationErrors>({});
  const [submittedNotice, setSubmittedNotice] = useState(false);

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
      setSubmittedNotice(false);
      return;
    }

    onAddTask({
      subject: subject.trim(),
      description: description.trim(),
      date,
      priority,
    });

    setSubject('');
    setDescription('');
    setDate(getLocalDateString(0));
    setPriority(TaskPriority.Medium);
    setErrors({});
    setSubmittedNotice(true);
    window.setTimeout(() => setSubmittedNotice(false), 2500);
  };

  const handleReset = () => {
    setSubject('');
    setDescription('');
    setDate(getLocalDateString(0));
    setPriority(TaskPriority.Medium);
    setErrors({});
    setSubmittedNotice(false);
    subjectInputRef.current?.focus();
  };

  return (
    <section
      id="add-task-section"
      aria-labelledby="add-task-heading"
      className="bg-white border border-slate-200 rounded-xl p-6"
    >
      <div className="mb-5">
        <h2
          id="add-task-heading"
          className="font-display text-lg font-semibold text-slate-900"
        >
          Add Study Task
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Enter your subject, task details, target date, and priority level.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label
            htmlFor="task-subject"
            className="block text-sm font-medium text-slate-800 mb-1.5"
          >
            Subject Name <span className="text-red-600">*</span>
          </label>
          <input
            ref={subjectInputRef}
            id="task-subject"
            name="subject"
            type="text"
            maxLength={60}
            value={subject}
            onChange={(e) => {
              setSubject(e.target.value);
              if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
            }}
            placeholder="e.g., Organic Chemistry"
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? 'subject-error' : undefined}
            className={`w-full min-h-[44px] px-3.5 py-2 text-sm text-slate-900 bg-white border rounded-lg transition-colors placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 ${
              errors.subject ? 'border-red-500' : 'border-slate-300'
            }`}
          />
          {errors.subject && (
            <p id="subject-error" role="alert" className="mt-1.5 text-xs font-medium text-red-600">
              {errors.subject}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="task-description"
            className="block text-sm font-medium text-slate-800 mb-1.5"
          >
            Task Description <span className="text-red-600">*</span>
          </label>
          <textarea
            id="task-description"
            name="description"
            rows={3}
            maxLength={240}
            value={description}
            onChange={(e) => {
              setDescription(e.target.value);
              if (errors.description) {
                setErrors((prev) => ({ ...prev, description: undefined }));
              }
            }}
            placeholder="e.g., Complete Chapter 5 practice problems and review lab notes"
            aria-invalid={Boolean(errors.description)}
            aria-describedby={errors.description ? 'description-error' : undefined}
            className={`w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border rounded-lg transition-colors placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 resize-y ${
              errors.description ? 'border-red-500' : 'border-slate-300'
            }`}
          />
          <div className="mt-1 flex items-center justify-between gap-2">
            {errors.description ? (
              <p id="description-error" role="alert" className="text-xs font-medium text-red-600">
                {errors.description}
              </p>
            ) : (
              <span className="text-xs text-slate-500">Be specific so it is easy to finish.</span>
            )}
            <span className="text-xs text-slate-400 font-mono tabular-nums shrink-0">
              {description.length}/240
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="task-date"
              className="block text-sm font-medium text-slate-800 mb-1.5"
            >
              Study Date <span className="text-red-600">*</span>
            </label>
            <input
              id="task-date"
              name="date"
              type="date"
              value={date}
              onChange={(e) => {
                setDate(e.target.value);
                if (errors.date) setErrors((prev) => ({ ...prev, date: undefined }));
              }}
              aria-invalid={Boolean(errors.date)}
              aria-describedby={errors.date ? 'date-error' : undefined}
              className={`w-full min-h-[44px] px-3.5 py-2 text-sm text-slate-900 font-mono tabular-nums bg-white border rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 ${
                errors.date ? 'border-red-500' : 'border-slate-300'
              }`}
            />
            {errors.date && (
              <p id="date-error" role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                {errors.date}
              </p>
            )}
          </div>

          <div>
            <span
              id="priority-group-label"
              className="block text-sm font-medium text-slate-800 mb-1.5"
            >
              Priority <span className="text-red-600">*</span>
            </span>
            <div
              role="radiogroup"
              aria-labelledby="priority-group-label"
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
                    className={`px-2 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-indigo-600 ${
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

        {submittedNotice && (
          <p
            role="status"
            className="text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2"
          >
            Study task added to your planner.
          </p>
        )}

        <div className="pt-2 flex flex-wrap items-center gap-3">
          <button
            type="submit"
            className="flex-1 inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 active:bg-indigo-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 cursor-pointer"
          >
            <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Add Task</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Clear</span>
          </button>
        </div>
      </form>

      <div
        id="instructions-section"
        className="mt-6 pt-5 border-t border-slate-200"
      >
        <h3 className="font-display text-sm font-semibold text-slate-900">
          How to Use StudyDesk
        </h3>
        <ol className="mt-2.5 space-y-2 text-xs text-slate-600 leading-relaxed list-decimal list-inside">
          <li>Add a subject, clear task description, due date, and priority above.</li>
          <li>Check off completed study tasks or use Edit to update details anytime.</li>
          <li>Filter between All Tasks, Pending, and Completed. Everything saves automatically in your browser.</li>
        </ol>
      </div>
    </section>
  );
}
