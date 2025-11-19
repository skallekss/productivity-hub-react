import React, { useState } from 'react';
import { Plus, Trash2, Check } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { Habit } from '../types';

const Habits: React.FC = () => {
  const [habits, setHabits] = useLocalStorage<Habit[]>('habits-data', []);
  const [newHabitName, setNewHabitName] = useState('');

  // Генерируем последние 7 дней для отображения
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return {
      dateStr: d.toISOString().split('T')[0],
      dayName: d.toLocaleDateString('ru-RU', { weekday: 'short' }),
      dayNum: d.getDate(),
    };
  });

  const addHabit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHabitName.trim()) return;
    
    const newHabit: Habit = {
      id: Date.now().toString(),
      name: newHabitName,
      completedDates: [],
    };

    setHabits((prev) => [...prev, newHabit]);
    setNewHabitName('');
  };

  const toggleHabitDate = (habitId: string, dateStr: string) => {
    setHabits((prev) =>
      prev.map((h) => {
        if (h.id !== habitId) return h;
        const exists = h.completedDates.includes(dateStr);
        return {
          ...h,
          completedDates: exists
            ? h.completedDates.filter((d) => d !== dateStr)
            : [...h.completedDates, dateStr],
        };
      })
    );
  };

  const deleteHabit = (id: string) => {
    if (window.confirm('Удалить эту привычку?')) {
      setHabits((prev) => prev.filter((h) => h.id !== id));
    }
  };

  const calculateStats = (habit: Habit) => {
    // Процент за последние 30 дней
    const today = new Date();
    let completedCount = 0;
    for (let i = 0; i < 30; i++) {
        const d = new Date();
        d.setDate(today.getDate() - i);
        const dateStr = d.toISOString().split('T')[0];
        if (habit.completedDates.includes(dateStr)) completedCount++;
    }
    return Math.round((completedCount / 30) * 100);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <header>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Трекер привычек</h1>
        <p className="text-slate-500 dark:text-slate-400">Формируйте полезные привычки шаг за шагом.</p>
      </header>

      {/* Форма добавления */}
      <form onSubmit={addHabit} className="flex gap-2">
        <input
          type="text"
          value={newHabitName}
          onChange={(e) => setNewHabitName(e.target.value)}
          placeholder="Новая привычка (например: Чтение 20 минут)"
          className="flex-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent focus:outline-none"
        />
        <button
          type="submit"
          className="bg-primary-600 hover:bg-primary-700 text-white px-6 rounded-xl font-medium transition-colors flex items-center gap-2"
        >
          <Plus size={20} />
          <span className="hidden sm:inline">Добавить</span>
        </button>
      </form>

      {/* Сетка привычек */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
        {/* Заголовок таблицы (дни недели) */}
        <div className="grid grid-cols-[1fr_repeat(7,minmax(40px,1fr))_60px] gap-2 p-4 border-b border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider self-end pb-1">Привычка</div>
          {last7Days.map((day) => (
            <div key={day.dateStr} className="flex flex-col items-center">
              <span className="text-xs text-slate-400 uppercase">{day.dayName}</span>
              <span className="text-sm font-bold text-slate-700 dark:text-slate-300">{day.dayNum}</span>
            </div>
          ))}
          <div className="text-center text-xs font-bold text-slate-400 uppercase tracking-wider self-end pb-1">Мес.</div>
        </div>

        {/* Список привычек */}
        <div className="divide-y divide-slate-100 dark:divide-slate-700">
          {habits.length === 0 ? (
            <div className="p-8 text-center text-slate-500">Пока нет привычек. Добавьте первую!</div>
          ) : (
            habits.map((habit) => (
              <div key={habit.id} className="grid grid-cols-[1fr_repeat(7,minmax(40px,1fr))_60px] gap-2 p-4 items-center hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors group">
                <div className="min-w-0 pr-4 flex items-center justify-between">
                    <span className="font-medium text-slate-800 dark:text-slate-200 truncate">{habit.name}</span>
                    <button 
                        onClick={() => deleteHabit(habit.id)}
                        className="text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
                    >
                        <Trash2 size={16} />
                    </button>
                </div>
                
                {last7Days.map((day) => {
                  const isCompleted = habit.completedDates.includes(day.dateStr);
                  return (
                    <div key={day.dateStr} className="flex justify-center">
                      <button
                        onClick={() => toggleHabitDate(habit.id, day.dateStr)}
                        className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200 ${
                          isCompleted
                            ? 'bg-primary-500 text-white shadow-md shadow-primary-500/30 scale-100'
                            : 'bg-slate-100 dark:bg-slate-700 text-transparent hover:bg-slate-200 dark:hover:bg-slate-600 scale-90'
                        }`}
                      >
                        <Check size={16} strokeWidth={3} />
                      </button>
                    </div>
                  );
                })}

                <div className="flex justify-center">
                    <div className="w-10 h-10 rounded-full border-4 border-slate-100 dark:border-slate-700 flex items-center justify-center text-[10px] font-bold text-slate-600 dark:text-slate-400 relative">
                        <svg className="absolute inset-0 transform -rotate-90 w-full h-full" viewBox="0 0 36 36">
                             <path
                                className="text-primary-500"
                                strokeDasharray={`${calculateStats(habit)}, 100`}
                                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="4"
                             />
                        </svg>
                        {calculateStats(habit)}%
                    </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Habits;