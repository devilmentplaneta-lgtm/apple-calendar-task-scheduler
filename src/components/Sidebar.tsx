import type { Category } from '../types';
import { motion } from 'framer-motion';

interface SidebarProps {
  categories: Category[];
  selectedCategory: string | null;
  onCategorySelect: (categoryId: string | null) => void;
  darkMode: boolean;
  onDarkModeToggle: () => void;
}

export default function Sidebar({
  categories,
  selectedCategory,
  onCategorySelect,
  darkMode,
  onDarkModeToggle,
}: SidebarProps) {
  const totalTasks = categories.reduce((sum, cat) => {
    return sum + (cat as any).taskCount || 0;
  }, 0);

  return (
    <div className="w-64 border-r border-gray-200 dark:border-gray-700 bg-apple-card dark:bg-apple-card-card p-4 flex flex-col">
      {/* アプリタイトル */}
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-apple-text-primary dark:text-apple-text-primary-dark">
          タスクスケジューラ
        </h1>
        <p className="text-sm text-apple-text-secondary dark:text-apple-text-secondary-dark mt-1">
          {totalTasks} タスク
        </p>
      </div>

      {/* カレンダー選択 */}
      <div className="mb-6">
        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
          カレンダー
        </h3>
        <div className="space-y-1">
          <motion.button
            className={`w-full text-left px-3 py-2 rounded-lg transition-all duration-200 ${
              selectedCategory === null
                ? 'bg-apple-blue text-white'
                : 'hover:bg-gray-100 dark:hover:bg-gray-800 text-apple-text-primary dark:text-apple-text-primary-dark'
            }`}
            onClick={() => onCategorySelect(null)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            すべて
          </motion.button>
        </div>
      </div>

      {/* カテゴリ一覧 */}
      <div className="flex-1">
        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
          カテゴリ
        </h3>
        <div className="space-y-1">
          {categories.map((category) => (
            <motion.button
              key={category.id}
              className={`w-full text-left px-3 py-2 rounded-lg transition-all duration-200 ${
                selectedCategory === category.id
                  ? 'bg-apple-blue text-white'
                  : 'hover:bg-gray-100 dark:hover:bg-gray-800 text-apple-text-primary dark:text-apple-text-primary-dark'
              }`}
              onClick={() => onCategorySelect(category.id)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: category.color }}
                />
                <span>{category.name}</span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* 設定 */}
      <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
        <motion.button
          className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-apple-text-primary dark:text-apple-text-primary-dark transition-all duration-200"
          onClick={onDarkModeToggle}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {darkMode ? (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
              ライトモード
            </>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
              ダークモード
            </>
          )}
        </motion.button>
      </div>
    </div>
  );
}
