import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { supabase } from '../lib/supabase';
import type { Transaction } from '../lib/database.types';

export type UserRole = 'viewer' | 'admin';

export type FilterState = {
  type: 'all' | 'income' | 'expense';
  category: string;
  searchQuery: string;
  sortBy: 'date' | 'amount';
  sortOrder: 'asc' | 'desc';
};

type AppContextType = {
  transactions: Transaction[];
  loading: boolean;
  error: string | null;
  role: UserRole;
  filters: FilterState;
  darkMode: boolean;
  setRole: (role: UserRole) => void;
  setFilters: (filters: Partial<FilterState>) => void;
  toggleDarkMode: () => void;
  addTransaction: (transaction: Omit<Transaction, 'id' | 'created_at' | 'updated_at'>) => Promise<void>;
  updateTransaction: (id: string, transaction: Partial<Transaction>) => Promise<void>;
  deleteTransaction: (id: string) => Promise<void>;
  refreshTransactions: () => Promise<void>;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [role, setRole] = useState<UserRole>('admin');
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });
  const [filters, setFiltersState] = useState<FilterState>({
    type: 'all',
    category: '',
    searchQuery: '',
    sortBy: 'date',
    sortOrder: 'desc',
  });

  const fetchTransactions = async () => {
    try {
      setLoading(true);
      setError(null);
      const { data, error: fetchError } = await supabase
        .from('transactions')
        .select('*')
        .order('date', { ascending: false });

      if (fetchError) throw fetchError;
      setTransactions(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch transactions');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const setFilters = (newFilters: Partial<FilterState>) => {
    setFiltersState(prev => ({ ...prev, ...newFilters }));
  };

  const toggleDarkMode = () => {
    setDarkMode(prev => !prev);
  };

  const addTransaction = async (transaction: Omit<Transaction, 'id' | 'created_at' | 'updated_at'>) => {
    try {
      const { error: insertError } = await supabase
        .from('transactions')
        .insert([transaction]);

      if (insertError) throw insertError;
      await fetchTransactions();
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Failed to add transaction');
    }
  };

  const updateTransaction = async (id: string, transaction: Partial<Transaction>) => {
    try {
      const { error: updateError } = await supabase
        .from('transactions')
        .update({ ...transaction, updated_at: new Date().toISOString() })
        .eq('id', id);

      if (updateError) throw updateError;
      await fetchTransactions();
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Failed to update transaction');
    }
  };

  const deleteTransaction = async (id: string) => {
    try {
      const { error: deleteError } = await supabase
        .from('transactions')
        .delete()
        .eq('id', id);

      if (deleteError) throw deleteError;
      await fetchTransactions();
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Failed to delete transaction');
    }
  };

  return (
    <AppContext.Provider
      value={{
        transactions,
        loading,
        error,
        role,
        filters,
        darkMode,
        setRole,
        setFilters,
        toggleDarkMode,
        addTransaction,
        updateTransaction,
        deleteTransaction,
        refreshTransactions: fetchTransactions,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
