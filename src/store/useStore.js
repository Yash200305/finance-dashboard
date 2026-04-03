import { create } from 'zustand';

const initialTransactions = [
  { id: 1, date: '2026-04-01', amount: 5000, category: 'Salary', type: 'income' },
  { id: 2, date: '2026-04-02', amount: 1200, category: 'Rent', type: 'expense' },
  { id: 3, date: '2026-04-03', amount: 150, category: 'Groceries', type: 'expense' },
  { id: 4, date: '2026-04-04', amount: 80, category: 'Entertainment', type: 'expense' },
  { id: 5, date: '2026-04-05', amount: 300, category: 'Freelance', type: 'income' },
];

export const useStore = create((set) => ({
  transactions: initialTransactions,
  role: 'Viewer', // 'Viewer' or 'Admin'
  setRole: (newRole) => set({ role: newRole }),
  deleteTransaction: (id) =>
    set((state) => ({
      transactions: state.transactions.filter((t) => t.id !== id),
    })),
}));