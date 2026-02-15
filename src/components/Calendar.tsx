import { format } from 'date-fns';
import { ja } from 'date-fns/locale';
import type { Task } from '../types';
import { getMonthDays, isToday, getWeekDays, formatMonth, formatDateKey } from '../utils/calendarUtils';
import { motion } from 'framer-motion';

interface CalendarProps {
  currentDate: Date;
  onMonthChange: (direction: 'prev' | 'next') => void;
  selectedDate: Date;
  onDateSelect: (date: Date) => void;
  tasks: Task[];
}

export default function Calendar({ currentDate, onMonthChange, selectedDate, onDateSelect, tasks }: CalendarProps) {
  const monthDays = getMonthDays(currentDate);
  const weekDays = getWeekDays();
  const selectedDateKey = formatDateKey(selectedDate);

  const getTasksForDay = (date: Date) => {
    const dateKey = formatDateKey(date);
    return tasks.filter(t => t.date === dateKey && !t.completed);
  };

  return (
    <div className="p-6 border-b border-gray-200 dark:border-gray-700">
      {/* ヘッダー */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold text-apple-text-primary dark:text-apple-text-primary-dark">
          {formatMonth(currentDate)}
        </h2>
        <div className="flex gap-2">
          <button
            className="btn btn-ghost"
            onClick={() => onMonthChange('prev')}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            className="btn btn-ghost"
            onClick={() => onMonthChange('next')}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* 曜日ヘッダー */}
      <div className="grid grid-cols-7 gap-2 mb-2">
        {weekDays.map((day, index) => (
          <div
            key={day}
            className={`text-center text-sm font-medium ${
              index === 0 ? 'text-red-500' : index === 6 ? 'text-blue-500' : 'text-gray-500'
            }`}
          >
            {day}
          </div>
        ))}
      </div>

      {/* カレンダーグリッド */}
      <div className="grid grid-cols-7 gap-2">
        {monthDays.map((date, index) => {
          const dateKey = formatDateKey(date);
          const dayTasks = getTasksForDay(date);
          const isSelected = dateKey === selectedDateKey;
          const isCurrentMonth = date.getMonth() === currentDate.getMonth();
          const isTodayDate = isToday(date);

          return (
            <motion.div
              key={dateKey}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.01 }}
              className={`calendar-day ${isSelected ? 'calendar-day-selected' : ''} ${
                isTodayDate ? 'calendar-day-today' : ''
              } ${!isCurrentMonth ? 'opacity-30' : ''}`}
              onClick={() => onDateSelect(date)}
            >
              <span
                className={`text-sm ${
                  isSelected
                    ? 'bg-apple-blue text-white w-7 h-7 flex items-center justify-center rounded-full'
                    : ''
                } ${isTodayDate && !isSelected ? 'text-apple-blue' : ''}`}
              >
                {format(date, 'd', { locale: ja })}
              </span>

              {/* タスクインジケーター */}
              <div className="flex gap-1 mt-1 flex-wrap">
                {dayTasks.slice(0, 3).map((task) => (
                  <div
                    key={task.id}
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: task.color }}
                  />
                ))}
                {dayTasks.length > 3 && (
                  <div className="w-1.5 h-1.5 rounded-full bg-gray-400 dark:bg-gray-500" />
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
