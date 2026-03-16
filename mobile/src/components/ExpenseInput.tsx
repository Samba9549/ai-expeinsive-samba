import React, { useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';

interface ExpenseInputProps {
  onAddExpense: (input: string) => Promise<void>;
  isLoading: boolean;
}

const ExpenseInput: React.FC<ExpenseInputProps> = ({
  onAddExpense,
  isLoading,
}) => {
  const [input, setInput] = useState('');

  const handleAdd = async () => {
    if (!input.trim()) {
      alert('Please enter an expense description');
      return;
    }
    try {
      await onAddExpense(input);
      setInput('');
    } catch (error: any) {
      alert(`Error: ${error.message}`);
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="e.g., Lunch at Taj Hotel 850"
        placeholderTextColor="#ccc"
        value={input}
        onChangeText={setInput}
        editable={!isLoading}
        multiline
      />
      <TouchableOpacity
        style={[styles.button, isLoading && styles.buttonDisabled]}
        onPress={handleAdd}
        disabled={isLoading}
      >
        {isLoading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Add Expense</Text>
        )}
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
    gap: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
    minHeight: 50,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default ExpenseInput;
