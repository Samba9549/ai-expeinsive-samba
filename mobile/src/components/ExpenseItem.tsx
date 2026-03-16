import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Expense } from '../types/expense';

interface ExpenseItemProps {
  expense: Expense;
  onDelete: (id: number) => Promise<void>;
  isDeleting: boolean;
}

const CATEGORY_EMOJI: { [key: string]: string } = {
  'Food & Dining': '🍔',
  Transport: '🚗',
  Shopping: '🛒',
  Entertainment: '📺',
  'Bills & Utilities': '📄',
  Health: '💊',
  Travel: '✈️',
  Other: '📦',
};

const ExpenseItem: React.FC<ExpenseItemProps> = ({
  expense,
  onDelete,
  isDeleting,
}) => {
  const handleDelete = () => {
    Alert.alert('Delete Expense', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            await onDelete(expense.id);
          } catch (error: any) {
            alert(`Error: ${error.message}`);
          }
        },
      },
    ]);
  };

  const emoji = CATEGORY_EMOJI[expense.category] || '📦';
  const date = new Date(expense.created_at).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <View style={styles.container}>
      <View style={styles.leftSection}>
        <Text style={styles.emoji}>{emoji}</Text>
        <View style={styles.details}>
          <Text style={styles.category}>{expense.category}</Text>
          <Text style={styles.description}>{expense.description}</Text>
          {expense.merchant && (
            <Text style={styles.merchant}>• {expense.merchant}</Text>
          )}
          <Text style={styles.date}>{date}</Text>
        </View>
      </View>

      <View style={styles.rightSection}>
        <Text style={styles.amount}>
          ₹{expense.amount.toLocaleString('en-IN')}
        </Text>
        <TouchableOpacity
          onPress={handleDelete}
          disabled={isDeleting}
          style={[styles.deleteButton, isDeleting && styles.deleteDisabled]}
        >
          <Text style={styles.deleteText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingVertical: 12,
    paddingHorizontal: 12,
    marginBottom: 10,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF',
  },
  leftSection: {
    flexDirection: 'row',
    flex: 1,
    gap: 12,
  },
  emoji: {
    fontSize: 24,
  },
  details: {
    flex: 1,
  },
  category: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  description: {
    fontSize: 13,
    color: '#666',
    marginBottom: 4,
  },
  merchant: {
    fontSize: 12,
    color: '#999',
    marginBottom: 4,
  },
  date: {
    fontSize: 11,
    color: '#bbb',
  },
  rightSection: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  amount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  deleteButton: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: '#ff3b30',
    borderRadius: 4,
  },
  deleteDisabled: {
    opacity: 0.6,
  },
  deleteText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
});

export default ExpenseItem;
