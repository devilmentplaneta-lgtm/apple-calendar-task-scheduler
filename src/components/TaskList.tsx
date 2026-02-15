import type { Task } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

interface TaskListProps {
  tasks: Task[];
  showCompleted: boolean;
  onShowCompletedToggle: (show: boolean) => void;
  onToggleTask: (taskId: string) => void;
  onDeleteTask: (taskId: string) => void;
  onEditTask: (task: Task) => void;
}

export default function TaskList({
  tasks,
  showCompleted,
  onShowCompletedToggle,
  onToggleTask,
  onDeleteTask,
  onEditTask,
}: TaskListProps) {
  const sortedTasks = [...tasks].sort((a, b) => {
    if (a.completed !== b.completed) {
      return a.completed ? 1 : -1;
    }
    if (a.time && b.time) {
      return a.time.localeCompare(b.time);
    }
    return 0;
  });

  return (
    <div className="flex-1 overflow-auto p-6">
      {/* ヘッダー */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-apple-text-primary dark:text-apple-text-primary-dark">
          タスク ({tasks.length})
        </h3>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={showCompleted}
            onChange={(e) => onShowCompletedToggle(e.target.checked)}
            className="w-4 h-4 text-apple-blue rounded focus:ring-apple-blue"
          />
          <span className="text-sm text-apple-text-secondary dark:text-apple-text-secondary-dark">
            完了したタスクを表示
          </span>
        </label>
      </div>

      {/* タスクリスト */}
      <AnimatePresence mode="popLayout">
        {sortedTasks.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-12"
          >
            <svg className="w-16 h-16 mx-auto mb-4 text-gray-300 dark:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            <p className="text-gray-400 dark:text-gray-500">
              タスクがありません
            </p>
            <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">
              ＋ボタンから追加できます
            </p>
          </motion.div>
        ) : (
          <div className="space-y-3">
            {sortedTasks.map((task) => (
              <motion.div
                key={task.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -100 }}
                className={`card p-4 transition-all duration-200 ${
                  task.completed ? 'opacity-60' : ''
                }`}
              >
                <div className="flex items-start gap-3">
                  {/* チェックボックス */}
                  <button
                    className="mt-1 flex-shrink-0"
                    onClick={() => onToggleTask(task.id)}
                  >
                    <div
                      className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all duration-200 ${
                        task.completed
                          ? 'bg-apple-blue border-apple-blue'
                          : 'border-gray-300 dark:border-gray-600 hover:border-apple-blue'
                      }`}
                    >
                      {task.completed && (
                        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                  </button>

                  {/* タスク内容 */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4
                        className={`font-medium ${
                          task.completed
                            ? 'line-through text-gray-400 dark:text-gray-500'
                            : 'text-apple-text-primary dark:text-apple-text-primary-dark'
                        }`}
                      >
                        {task.title}
                      </h4>
                      <span
                        className="task-chip text-xs px-2 py-0.5 rounded-full"
                        style={{
                          backgroundColor: `${task.color}20`,
                          color: task.color,
                        }}
                      >
                        {task.category}
                      </span>
                    </div>

                    {task.description && (
                      <p
                        className={`text-sm mb-2 ${
                          task.completed
                            ? 'text-gray-400 dark:text-gray-500'
                            : 'text-apple-text-secondary dark:text-apple-text-secondary-dark'
                        }`}
                      >
                        {task.description}
                      </p>
                    )}

                    {task.time && (
                      <div className="flex items-center gap-1 text-sm text-apple-text-secondary dark:text-apple-text-secondary-dark">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>{task.time}</span>
                      </div>
                    )}
                  </div>

                  {/* アクションボタン */}
                  <div className="flex gap-2">
                    <button
                      className="btn-ghost p-2 text-gray-400 hover:text-apple-blue"
                      onClick={() => onEditTask(task)}
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </button>
                    <button
                      className="btn-ghost p-2 text-gray-400 hover:text-red-500"
                      onClick={() => onDeleteTask(task.id)}
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
