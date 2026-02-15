import { format, startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, isSameDay, addMonths, subMonths } from 'date-fns';
import { ja } from 'date-fns/locale';

export const getMonthDays = (date: Date) => {
  const monthStart = startOfMonth(date);
  const monthEnd = endOfMonth(date);
  const startDate = startOfWeek(monthStart, { locale: ja, weekStartsOn: 0 });
  const endDate = endOfWeek(monthEnd, { locale: ja });

  return eachDayOfInterval({ start: startDate, end: endDate });
};

export const isToday = (date: Date) => {
  return isSameDay(date, new Date());
};

export const getWeekDays = () => {
  return ['日', '月', '火', '水', '木', '金', '土'];
};

export const formatMonth = (date: Date) => {
  return format(date, 'yyyy年 M月', { locale: ja });
};

export const formatDateKey = (date: Date) => {
  return format(date, 'yyyy-MM-dd');
};

export const parseDateKey = (dateKey: string) => {
  const [year, month, day] = dateKey.split('-').map(Number);
  return new Date(year, month - 1, day);
};

export { addMonths, subMonths };
