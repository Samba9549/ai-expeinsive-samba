import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
} from 'react-native';
import { Expense } from '../types/expense';

interface ExpenseSuccessProps {
  expense: Expense | null;
  onHide?: () => void;
}

const ExpenseSuccess: React.FC<ExpenseSuccessProps> = ({
  expense,
  onHide,
}) => {
  const [fadeAnim] = useState(new Animated.Value(0));

  useEffect(() => {
    if (expense) {
      Animated.sequence([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.delay(2700),
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start(() => {
        onHide?.();
      });
    }
  }, [expense, fadeAnim, onHide]);

  if (!expense) return null;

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

  const emoji = CATEGORY_EMOJI[expense.category] || '📦';

  return (
    <Animated.View
      style={[
        styles.container,
        {
          opacity: fadeAnim,
        },
      ]}
    >
      <View style={styles.card}>
        <Text style={styles.icon}>✅</Text>
        <Text style={styles.title}>Expense Added!</Text>
        <View style={styles.details}>
          <Text style={styles.amount}>
            ₹{expense.amount.toLocaleString('en-IN')}
          </Text>
          <Text style={styles.category}>
            {emoji} {expense.category}
          </Text>
          {expense.description && (
            <Text style={styles.description}>{expense.description}</Text>
          )}
        </View>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    padding: 16,
    zIndex: 1000,
  },
  card: {
    backgroundColor: '#34C759',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  icon: {
    fontSize: 32,
    marginBottom: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 8,
  },
  details: {
    alignItems: 'center',
    gap: 4,
  },
  amount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  category: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.9)',
  },
  description: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 4,
  },
});

export default ExpenseSuccess;
