import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import {
  addExpense as apiAddExpense,
  getExpenses as apiGetExpenses,
  deleteExpense as apiDeleteExpense,
} from '../services/api';
import { Expense } from '../types/expense';
import {
  ExpenseInput,
  ExpenseList,
  ExpenseSuccess,
} from '../components';

const ExpenseTrackerScreen: React.FC = () => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [successExpense, setSuccessExpense] = useState<Expense | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  const [isDeletingId, setIsDeletingId] = useState<number | null>(null);

  // Load expenses on mount
  useEffect(() => {
    loadExpenses();
  }, []);

  const loadExpenses = async () => {
    try {
      setIsLoading(true);
      const data = await apiGetExpenses();
      setExpenses(data);
    } catch (error: any) {
      console.error('Failed to load expenses:', error.message);
      alert(`Error loading expenses: ${error.message}`);
      setExpenses([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddExpense = async (input: string) => {
    try {
      setIsAdding(true);
      const newExpense = await apiAddExpense(input);
      
      // Show success card
      setSuccessExpense(newExpense);
      
      // Add to top of list
      setExpenses((prev) => [newExpense, ...prev]);
    } catch (error: any) {
      throw new Error(error.message || 'Failed to add expense');
    } finally {
      setIsAdding(false);
    }
  };

  const handleDeleteExpense = async (id: number) => {
    try {
      setIsDeletingId(id);
      await apiDeleteExpense(id);
      
      // Remove from list
      setExpenses((prev) => prev.filter((exp) => exp.id !== id));
    } catch (error: any) {
      throw new Error(error.message || 'Failed to delete expense');
    } finally {
      setIsDeletingId(null);
    }
  };

  const handleRefresh = async () => {
    await loadExpenses();
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>💰 AI Expense Tracker</Text>
          <Text style={styles.subtitle}>Add expenses in plain English</Text>
        </View>

        {/* Success Notification */}
        <ExpenseSuccess
          expense={successExpense}
          onHide={() => setSuccessExpense(null)}
        />

        {/* Input Form */}
        <View style={styles.inputSection}>
          <ExpenseInput
            onAddExpense={handleAddExpense}
            isLoading={isAdding}
          />
        </View>

        {/* Expense List */}
        <View style={styles.listSection}>
          <ExpenseList
            expenses={expenses}
            onRefresh={handleRefresh}
            onDelete={handleDeleteExpense}
            isLoading={isLoading}
            isDeletingId={isDeletingId}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 4,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#888',
    textAlign: 'center',
  },
  inputSection: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  listSection: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 16,
  },
});

export default ExpenseTrackerScreen;
