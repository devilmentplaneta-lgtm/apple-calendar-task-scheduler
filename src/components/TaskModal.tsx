import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Task, Category } from '../types';

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (taskData: Omit<Task, 'id' | 'completed'>) => void;
  task: Task | null;
  selectedDate: string;
  categories: Category[];
}

export default function TaskModal({
  isOpen,
  onClose,
  onSubmit,
  task,
  selectedDate,
  categories,
}: TaskModalProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [category, setCategory] = useState(categories[0].id);

  // タスク編集時の初期値設定
  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description || '');
      setDate(task.date);
      setTime(task.time || '');
      setCategory(task.category);
    } else {
      setTitle('');
      setDescription('');
      setDate(selectedDate);
      setTime('');
      setCategory(categories[0].id);
    }
  }, [task, selectedDate, categories]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const selectedCategory = categories.find(c => c.id === category);
    onSubmit({
      title: title.trim(),
      description: description.trim(),
      date,
      time: time || undefined,
      category,
      color: selectedCategory?.color || '#007AFF',
    });

    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* オーバーレイ */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            onClick={onClose}
          />

          {/* モーダル */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div
              className="card w-full max-w-md p-6 relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* ヘッダー */}
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-apple-text-primary dark:text-apple-text-primary-dark">
                  {task ? 'タスクを編集' : '新しいタスク'}
                </h2>
                <button
                  className="btn-ghost p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                  onClick={onClose}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* フォーム */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* タイトル */}
                <div>
                  <label className="block text-sm font-medium text-apple-text-secondary dark:text-apple-text-secondary-dark mb-2">
                    タイトル *
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="input"
                    placeholder="タスクのタイトル"
                    autoFocus
                  />
                </div>

                {/* 日付 */}
                <div>
                  <label className="block text-sm font-medium text-apple-text-secondary dark:text-apple-text-secondary-dark mb-2">
                    日付 *
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="input"
                  />
                </div>

                {/* 時間 */}
                <div>
                  <label className="block text-sm font-medium text-apple-text-secondary dark:text-apple-text-secondary-dark mb-2">
                    時間（任意）
                  </label>
                  <input
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="input"
                  />
                </div>

                {/* カテゴリ */}
                <div>
                  <label className="block text-sm font-medium text-apple-text-secondary dark:text-apple-text-secondary-dark mb-2">
                    カテゴリ
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {categories.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        className={`p-3 rounded-lg border-2 transition-all duration-200 ${
                          category === cat.id
                            ? 'border-apple-blue bg-apple-blue/10'
                            : 'border-gray-200 dark:border-gray-600 hover:border-gray-300'
                        }`}
                        onClick={() => setCategory(cat.id)}
                      >
                        <div className="flex items-center gap-2">
                          <div
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: cat.color }}
                          />
                          <span className="text-sm font-medium text-apple-text-primary dark:text-apple-text-primary-dark">
                            {cat.name}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* 説明 */}
                <div>
                  <label className="block text-sm font-medium text-apple-text-secondary dark:text-apple-text-secondary-dark mb-2">
                    説明（任意）
                  </label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="input resize-none"
                    rows={3}
                    placeholder="詳細を入力..."
                  />
                </div>

                {/* ボタン */}
                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    className="btn btn-secondary flex-1"
                    onClick={onClose}
                  >
                    キャンセル
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary flex-1"
                    disabled={!title.trim()}
                  >
                    {task ? '保存' : '作成'}
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
