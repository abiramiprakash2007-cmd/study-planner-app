import { Search, X, BookOpen, ArrowUpDown, Undo2 } from 'lucide-react';
import { StudyTask, TaskFilter, TaskSort } from '../types/task';
import { TaskRow } from './TaskRow';

interface TaskListSectionProps {
  tasks: StudyTask[];
  filteredTasks: StudyTask[];
  filter: TaskFilter;
  sortBy: TaskSort;
  searchQuery: string;
  totalCount: number;
  pendingCount: number;
  completedCount: number;
  lastDeletedTask: StudyTask | null;
  onFilterChange: (filter: TaskFilter) => void;
  onSortChange: (sort: TaskSort) => void;
  onSearchChange: (query: string) => void;
  onToggleComplete: (taskId: string) => void;
  onEditTask: (task: StudyTask) => void;
  onDeleteTask: (taskId: string) => void;
  onUndoDelete: () => void;
  onDismissUndo: () => void;
  onClearCompleted: () => void;
  onFocusAddForm: () => void;
  onLoadSampleTasks: () => void;
}

export function TaskListSection({
  tasks,
  filteredTasks,
  filter,
  sortBy,
  searchQuery,
  totalCount,
  pendingCount,
  completedCount,
  lastDeletedTask,
  onFilterChange,
  onSortChange,
  onSearchChange,
  onToggleComplete,
  onEditTask,
  onDeleteTask,
  onUndoDelete,
  onDismissUndo,
  onClearCompleted,
  onFocusAddForm,
  onLoadSampleTasks,
}: TaskListSectionProps) {
  const filterOptions: { value: TaskFilter; label: string; count: number }[] = [
    { value: TaskFilter.All, label: 'All Tasks', count: totalCount },
    { value: TaskFilter.Pending, label: 'Pending', count: pendingCount },
    { value: TaskFilter.Completed, label: 'Completed', count: completedCount },
  ];

  const hasActiveSearch = searchQuery.trim().length > 0;

  return (
    <section
      id="task-list-section"
      aria-labelledby="task-list-heading"
      className="bg-white border border-slate-200 rounded-xl overflow-hidden"
    >
      <div className="px-5 py-4 border-b border-slate-200 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2
              id="task-list-heading"
              className="font-display text-lg font-semibold text-slate-900"
            >
              Your Study Tasks
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Organize upcoming assignments, exams, and daily review sessions.
            </p>
          </div>

          {completedCount > 0 && (
            <button
              type="button"
              onClick={onClearCompleted}
              className="min-h-[36px] px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Clear Completed
            </button>
          )}
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div
            role="group"
            aria-label="Filter tasks by status"
            className="inline-flex items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-lg self-start overflow-x-auto max-w-full"
          >
            {filterOptions.map((item) => {
              const isActive = filter === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => onFilterChange(item.value)}
                  className={`min-h-[36px] px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-indigo-600 ${
                    isActive
                      ? 'bg-white text-slate-900 shadow-xs border border-slate-200/80'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="ml-1.5 font-mono tabular-nums text-slate-500">
                    ({item.count})
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5">
            <div className="relative flex-1 sm:w-52">
              <label htmlFor="task-search" className="sr-only">
                Search tasks by subject or description
              </label>
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="task-search"
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search subject or task..."
                className="w-full min-h-[40px] pl-9 pr-8 py-1.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600"
              />
              {hasActiveSearch && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 rounded cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="relative shrink-0">
              <label htmlFor="task-sort" className="sr-only">
                Sort tasks
              </label>
              <ArrowUpDown
                className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <select
                id="task-sort"
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value as TaskSort)}
                className="min-h-[40px] pl-8 pr-7 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 cursor-pointer"
              >
                <option value={TaskSort.DueDate}>Sort: Due Date</option>
                <option value={TaskSort.Priority}>Sort: Priority</option>
                <option value={TaskSort.Newest}>Sort: Newest</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {lastDeletedTask && (
        <div
          role="status"
          className="px-5 py-3 bg-slate-900 text-white flex flex-wrap items-center justify-between gap-3 text-xs"
        >
          <span>
            Removed <strong className="font-semibold">{lastDeletedTask.subject}</strong> task.
          </span>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onUndoDelete}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 font-medium text-slate-900 bg-white rounded-md hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <Undo2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Undo</span>
            </button>
            <button
              type="button"
              onClick={onDismissUndo}
              aria-label="Dismiss notification"
              className="p-1 text-slate-300 hover:text-white rounded cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {tasks.length === 0 ? (
        <div className="px-6 py-14 text-center">
          <div className="mx-auto w-11 h-11 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-600 mb-4">
            <BookOpen className="w-5 h-5" aria-hidden="true" />
          </div>
          <h3 className="font-display text-base font-semibold text-slate-900">
            No study tasks yet
          </h3>
          <p className="mt-1.5 text-sm text-slate-600 max-w-md mx-auto">
            Create your first study task using the form to keep track of homework, exam prep, and reading assignments.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onFocusAddForm}
              className="min-h-[42px] px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Add First Task
            </button>
            <button
              type="button"
              onClick={onLoadSampleTasks}
              className="min-h-[42px] px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Load Sample Tasks
            </button>
          </div>
        </div>
      ) : filteredTasks.length === 0 ? (
        <div className="px-6 py-12 text-center">
          <h3 className="font-display text-base font-semibold text-slate-900">
            {hasActiveSearch
              ? 'No matching study tasks'
              : filter === TaskFilter.Pending
                ? 'All caught up — no pending tasks'
                : 'No completed tasks yet'}
          </h3>
          <p className="mt-1.5 text-sm text-slate-600 max-w-md mx-auto">
            {hasActiveSearch
              ? `No tasks matched "${searchQuery.trim()}". Try clearing your search or switching filters.`
              : filter === TaskFilter.Pending
                ? 'Every task in your planner is marked complete.'
                : 'Check off a pending task to see your completed work here.'}
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            {hasActiveSearch && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="min-h-[40px] px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
              >
                Clear Search
              </button>
            )}
            {filter !== TaskFilter.All && (
              <button
                type="button"
                onClick={() => onFilterChange(TaskFilter.All)}
                className="min-h-[40px] px-4 py-2 text-sm font-medium text-indigo-700 bg-indigo-50 border border-indigo-200 rounded-lg hover:bg-indigo-100 transition-colors cursor-pointer"
              >
                Show All Tasks
              </button>
            )}
          </div>
        </div>
      ) : (
        <ul className="divide-y divide-slate-200" aria-label="Study task list">
          {filteredTasks.map((task) => (
            <TaskRow
              key={task.id}
              task={task}
              onToggleComplete={onToggleComplete}
              onEdit={onEditTask}
              onDelete={onDeleteTask}
            />
          ))}
        </ul>
      )}
    </section>
  );
}
