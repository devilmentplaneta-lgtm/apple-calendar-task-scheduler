import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Task } from './types';
import { DEFAULT_CATEGORIES } from './types';
import { storage } from './utils/storage';
import { formatDateKey, addMonths, subMonths } from './utils/calendarUtils';
import Calendar from './components/Calendar';
import Sidebar from './components/Sidebar';
import TaskList from './components/TaskList';
import TaskModal from './components/TaskModal';

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showCompleted, setShowCompleted] = useState(true);
  const [darkMode, setDarkMode] = useState(() => {
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  // ダークモードの適用
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // タスクのロード
  useEffect(() => {
    const savedTasks = storage.getTasks();
    setTasks(savedTasks);
  }, []);

  // タスクの保存
  useEffect(() => {
    storage.saveTasks(tasks);
  }, [tasks]);

  const selectedDateKey = formatDateKey(selectedDate);

  // フィルタリング
  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      const dateMatch = task.date === selectedDateKey;
      const categoryMatch = !selectedCategory || task.category === selectedCategory;
      const completedMatch = showCompleted || !task.completed;
      return dateMatch && categoryMatch && completedMatch;
    });
  }, [tasks, selectedDateKey, selectedCategory, showCompleted]);

  // タスクの追加
  const handleAddTask = (taskData: Omit<Task, 'id' | 'completed'>) => {
    const category = DEFAULT_CATEGORIES.find(c => c.id === taskData.category);
    const newTask: Task = {
      ...taskData,
      id: Date.now().toString(),
      completed: false,
      color: category?.color || '#007AFF',
    };
    setTasks([...tasks, newTask]);
  };

  // タスクの編集
  const handleEditTask = (taskData: Omit<Task, 'id' | 'completed'>) => {
    if (!editingTask) return;
    const category = DEFAULT_CATEGORIES.find(c => c.id === taskData.category);
    const updatedTask: Task = {
      ...taskData,
      id: editingTask.id,
      completed: editingTask.completed,
      color: category?.color || '#007AFF',
    };
    setTasks(tasks.map(t => t.id === editingTask.id ? updatedTask : t));
  };

  // タスクの削除
  const handleDeleteTask = (taskId: string) => {
    setTasks(tasks.filter(t => t.id !== taskId));
  };

  // タスクの完了状態切り替え
  const handleToggleTask = (taskId: string) => {
    setTasks(tasks.map(t => t.id === taskId ? { ...t, completed: !t.completed } : t));
  };

  // モーダルを開く（新規作成）
  const openNewTaskModal = () => {
    setEditingTask(null);
    setIsModalOpen(true);
  };

  // モーダルを開く（編集）
  const openEditTaskModal = (task: Task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-apple-background dark:bg-apple-background-dark transition-colors duration-300">
      <div className="flex h-screen">
        <Sidebar
          categories={DEFAULT_CATEGORIES}
          selectedCategory={selectedCategory}
          onCategorySelect={setSelectedCategory}
          darkMode={darkMode}
          onDarkModeToggle={() => setDarkMode(!darkMode)}
        />

        <div className="flex-1 flex flex-col overflow-hidden">
          <Calendar
            currentDate={currentDate}
            onMonthChange={(direction) => {
              setCurrentDate(direction === 'next' ? addMonths(currentDate, 1) : subMonths(currentDate, 1));
            }}
            selectedDate={selectedDate}
            onDateSelect={setSelectedDate}
            tasks={tasks}
          />

          <TaskList
            tasks={filteredTasks}
            showCompleted={showCompleted}
            onShowCompletedToggle={setShowCompleted}
            onToggleTask={handleToggleTask}
            onDeleteTask={handleDeleteTask}
            onEditTask={openEditTaskModal}
          />
        </div>
      </div>

      {/* 追加ボタン（フローティング） */}
      <motion.button
        className="fixed bottom-8 right-8 w-16 h-16 bg-apple-blue hover:bg-blue-600 text-white rounded-full shadow-apple-lg flex items-center justify-center"
        onClick={openNewTaskModal}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
      </motion.button>

      <AnimatePresence>
        {isModalOpen && (
          <TaskModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            onSubmit={editingTask ? handleEditTask : handleAddTask}
            task={editingTask}
            selectedDate={selectedDateKey}
            categories={DEFAULT_CATEGORIES}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
