import React, { useState, useMemo } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Plus, ArrowUpCircle, ArrowDownCircle, X } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { Transaction, TransactionType } from '../types';

const COLORS = ['#6366f1', '#ec4899', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444'];

const Finance: React.FC = () => {
  const [transactions, setTransactions] = useLocalStorage<Transaction[]>('finance-data', []);
  const [amount, setAmount] = useState('');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Еда');
  const [type, setType] = useState<TransactionType>('expense');

  const addTransaction = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !title) return;

    const newTransaction: Transaction = {
      id: Date.now().toString(),
      title,
      amount: parseFloat(amount),
      type,
      category,
      date: new Date().toISOString().split('T')[0],
    };

    setTransactions((prev) => [newTransaction, ...prev]);
    setAmount('');
    setTitle('');
  };

  const deleteTransaction = (id: string) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  const stats = useMemo(() => {
    const income = transactions.filter((t) => t.type === 'income').reduce((acc, t) => acc + t.amount, 0);
    const expense = transactions.filter((t) => t.type === 'expense').reduce((acc, t) => acc + t.amount, 0);
    const balance = income - expense;
    return { income, expense, balance };
  }, [transactions]);

  const chartData = useMemo(() => {
    const expenses = transactions.filter((t) => t.type === 'expense');
    const grouped = expenses.reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {} as Record<string, number>);

    return Object.keys(grouped).map((key) => ({
      name: key,
      value: grouped[key],
    }));
  }, [transactions]);

  const categories = type === 'expense' 
    ? ['Еда', 'Транспорт', 'Жилье', 'Развлечения', 'Здоровье', 'Другое']
    : ['Зарплата', 'Фриланс', 'Подарок', 'Другое'];

  return (
    <div className="space-y-8 animate-fade-in">
      <header>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Финансы</h1>
        <p className="text-slate-500 dark:text-slate-400">Контролируйте свои доходы и расходы.</p>
      </header>

      {/* Карточки баланса */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg shadow-indigo-500/20">
          <p className="text-indigo-100 mb-1">Текущий баланс</p>
          <h2 className="text-3xl font-bold">{stats.balance.toLocaleString('ru-RU')} ₽</h2>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-700 flex items-center gap-4">
          <div className="p-3 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-full">
            <ArrowUpCircle size={24} />
          </div>
          <div>
            <p className="text-slate-500 text-sm">Доходы</p>
            <p className="text-xl font-bold text-slate-900 dark:text-white">+{stats.income.toLocaleString('ru-RU')} ₽</p>
          </div>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-700 flex items-center gap-4">
          <div className="p-3 bg-red-100 dark:bg-red-900/30 text-red-500 rounded-full">
            <ArrowDownCircle size={24} />
          </div>
          <div>
            <p className="text-slate-500 text-sm">Расходы</p>
            <p className="text-xl font-bold text-slate-900 dark:text-white">-{stats.expense.toLocaleString('ru-RU')} ₽</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Форма и список */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-700">
            <h3 className="text-lg font-bold mb-4 text-slate-800 dark:text-white">Добавить операцию</h3>
            <form onSubmit={addTransaction} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
               <div className="flex gap-2 sm:col-span-2 bg-slate-100 dark:bg-slate-700 p-1 rounded-lg w-fit">
                 <button
                   type="button"
                   onClick={() => setType('expense')}
                   className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${type === 'expense' ? 'bg-white dark:bg-slate-600 shadow-sm text-red-500' : 'text-slate-500'}`}
                 >
                   Расход
                 </button>
                 <button
                   type="button"
                   onClick={() => setType('income')}
                   className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${type === 'income' ? 'bg-white dark:bg-slate-600 shadow-sm text-green-500' : 'text-slate-500'}`}
                 >
                   Доход
                 </button>
               </div>

               <input
                 type="text"
                 placeholder="Название (например: Обед)"
                 value={title}
                 onChange={(e) => setTitle(e.target.value)}
                 className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-600 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
               />
               <input
                 type="number"
                 placeholder="Сумма"
                 value={amount}
                 onChange={(e) => setAmount(e.target.value)}
                 className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-600 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
               />
               <select
                 value={category}
                 onChange={(e) => setCategory(e.target.value)}
                 className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-600 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
               >
                 {categories.map(c => <option key={c} value={c}>{c}</option>)}
               </select>
               
               <button 
                 type="submit" 
                 className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl px-4 py-3 flex items-center justify-center gap-2 transition-colors"
               >
                 <Plus size={18} /> Добавить
               </button>
            </form>
          </div>

          <div className="space-y-3">
             <h3 className="text-lg font-bold text-slate-800 dark:text-white">История</h3>
             {transactions.length === 0 ? (
               <p className="text-slate-500">История операций пуста</p>
             ) : (
               transactions.slice(0, 10).map((t) => (
                 <div key={t.id} className="flex items-center justify-between bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${t.type === 'income' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-500'}`}>
                        {t.type === 'income' ? <ArrowUpCircle size={20} /> : <ArrowDownCircle size={20} />}
                      </div>
                      <div>
                        <p className="font-medium text-slate-800 dark:text-slate-200">{t.title}</p>
                        <p className="text-xs text-slate-500">{t.category} • {t.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                       <span className={`font-bold ${t.type === 'income' ? 'text-green-600' : 'text-slate-900 dark:text-white'}`}>
                         {t.type === 'income' ? '+' : '-'}{t.amount} ₽
                       </span>
                       <button onClick={() => deleteTransaction(t.id)} className="text-slate-300 hover:text-slate-500">
                         <X size={16} />
                       </button>
                    </div>
                 </div>
               ))
             )}
          </div>
        </div>

        {/* График */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-700 h-fit">
          <h3 className="text-lg font-bold mb-6 text-slate-800 dark:text-white">Структура расходов</h3>
          {chartData.length > 0 ? (
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#fff' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="h-64 flex items-center justify-center text-slate-400 text-center text-sm">
              Добавьте расходы, <br/> чтобы увидеть статистику
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Finance;