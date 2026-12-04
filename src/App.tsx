import { useEffect, useMemo, useRef, useState } from 'react';
import { Header } from './components/Header';
import { TaskForm } from './components/TaskForm';
import { StudySummary } from './components/StudySummary';
import { TaskListSection } from './components/TaskListSection';
import { EditTaskModal } from './components/EditTaskModal';
import {
  StudyTask,
  TaskFilter,
  TaskFormValues,
  TaskSort,
} from './types/task';
import {
  buildSampleTasks,
  createTaskId,
  loadTasksFromStorage,
  saveTasksToStorage,
  sortStudyTasks,
} from './utils/tasks';

export default function App() {
  const [tasks, setTasks] = useState<StudyTask[]>(() => loadTasksFromStorage());
  const [filter, setFilter] = useState<TaskFilter>(TaskFilter.All);
  const [sortBy, setSortBy] = useState<TaskSort>(TaskSort.DueDate);
  const [searchQuery, setSearchQuery] = useState('');
  const [editingTask, setEditingTask] = useState<StudyTask | null>(null);
  const [lastDeletedTask, setLastDeletedTask] = useState<StudyTask | null>(null);

  const subjectInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    saveTasksToStorage(tasks);
  }, [tasks]);

  const totalCount = tasks.length;
  const completedCount = useMemo(
    () => tasks.filter((task) => task.completed).length,
    [tasks]
  );
  const pendingCount = totalCount - completedCount;

  const filteredTasks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const matching = tasks.filter((task) => {
      if (filter === TaskFilter.Pending && task.completed) return false;
      if (filter === TaskFilter.Completed && !task.completed) return false;
      if (query) {
        const inSubject = task.subject.toLowerCase().includes(query);
        const inDescription = task.description.toLowerCase().includes(query);
        if (!inSubject && !inDescription) return false;
      }
      return true;
    });

    return sortStudyTasks(matching, sortBy);
  }, [tasks, filter, searchQuery, sortBy]);

  const handleFocusAddForm = () => {
    const formSection = document.getElementById('add-task-section');
    formSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => {
      subjectInputRef.current?.focus();
    }, 150);
  };

  const handleAddTask = (values: TaskFormValues) => {
    const newTask: StudyTask = {
      id: createTaskId(),
      subject: values.subject,
      description: values.description,
      date: values.date,
      priority: values.priority,
      completed: false,
      createdAt: Date.now(),
    };

    setTasks((prev) => [newTask, ...prev]);
    if (filter === TaskFilter.Completed) {
      setFilter(TaskFilter.All);
    }
  };

  const handleToggleComplete = (taskId: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleSaveEditedTask = (taskId: string, updated: TaskFormValues) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId
          ? {
              ...task,
              subject: updated.subject,
              description: updated.description,
              date: updated.date,
              priority: updated.priority,
            }
          : task
      )
    );
    setEditingTask(null);
  };

  const handleDeleteTask = (taskId: string) => {
    const target = tasks.find((task) => task.id === taskId);
    if (!target) return;
    setTasks((prev) => prev.filter((task) => task.id !== taskId));
    setLastDeletedTask(target);
  };

  const handleUndoDelete = () => {
    if (!lastDeletedTask) return;
    const restored = lastDeletedTask;
    setTasks((prev) => {
      if (prev.some((t) => t.id === restored.id)) return prev;
      return [restored, ...prev];
    });
    setLastDeletedTask(null);
  };

  const handleClearCompleted = () => {
    setTasks((prev) => prev.filter((task) => !task.completed));
  };

  const handleLoadSampleTasks = () => {
    setTasks((prev) => (prev.length === 0 ? buildSampleTasks() : prev));
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header onQuickNewTask={handleFocusAddForm} />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
            Daily Study Planner
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-slate-600 max-w-2xl">
            Plan your subjects, prioritize upcoming coursework, and track your study progress in one place.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-6">
            <TaskForm
              subjectInputRef={subjectInputRef}
              onAddTask={handleAddTask}
            />
          </div>

          <div className="lg:col-span-8 space-y-6">
            <StudySummary
              totalCount={totalCount}
              pendingCount={pendingCount}
              completedCount={completedCount}
            />

            <TaskListSection
              tasks={tasks}
              filteredTasks={filteredTasks}
              filter={filter}
              sortBy={sortBy}
              searchQuery={searchQuery}
              totalCount={totalCount}
              pendingCount={pendingCount}
              completedCount={completedCount}
              lastDeletedTask={lastDeletedTask}
              onFilterChange={setFilter}
              onSortChange={setSortBy}
              onSearchChange={setSearchQuery}
              onToggleComplete={handleToggleComplete}
              onEditTask={setEditingTask}
              onDeleteTask={handleDeleteTask}
              onUndoDelete={handleUndoDelete}
              onDismissUndo={() => setLastDeletedTask(null)}
              onClearCompleted={handleClearCompleted}
              onFocusAddForm={handleFocusAddForm}
              onLoadSampleTasks={handleLoadSampleTasks}
            />
          </div>
        </div>
      </main>

      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>StudyDesk · Personal Student Study Planner</span>
          <span>Saved automatically in your browser localStorage</span>
        </div>
      </footer>

      <EditTaskModal
        task={editingTask}
        onSave={handleSaveEditedTask}
        onClose={() => setEditingTask(null)}
      />
    </div>
  );
}
