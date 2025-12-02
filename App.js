import React, { useState } from 'react';
import { 
  View, 
  TextInput, 
  Text, 
  TouchableOpacity, 
  StyleSheet,
  ScrollView,
  SafeAreaView 
} from 'react-native';

const App = () => {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [operator, setOperator] = useState('');
  const [result, setResult] = useState('');

  const handleOperation = (op) => {
    setOperator(op);
  };

  const calculateResult = () => {
    if (!num1 || !num2 || !operator) {
      setResult('Veuillez remplir tous les champs');
      return;
    }

    const n1 = parseFloat(num1);
    const n2 = parseFloat(num2);

    if (isNaN(n1) || isNaN(n2)) {
      setResult('Veuillez entrer des nombres valides');
      return;
    }

    let calculationResult;
    switch (operator) {
      case '+':
        calculationResult = n1 + n2;
        break;
      case '-':
        calculationResult = n1 - n2;
        break;
      case '*':
        calculationResult = n1 * n2;
        break;
      default:
        calculationResult = 0;
    }

    setResult(calculationResult.toString());
  };

  const clearAll = () => {
    setNum1('');
    setNum2('');
    setOperator('');
    setResult('');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Text style={styles.title}>Calculatrice</Text>
        
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Premier nombre"
            value={num1}
            onChangeText={setNum1}
            keyboardType="numeric"
          />
          
          <TextInput
            style={styles.input}
            placeholder="Deuxième nombre"
            value={num2}
            onChangeText={setNum2}
            keyboardType="numeric"
          />
        </View>

        <View style={styles.operatorContainer}>
          <TouchableOpacity
            style={[styles.operatorButton, operator === '+' && styles.selectedOperator]}
            onPress={() => handleOperation('+')}
          >
            <Text style={styles.operatorText}>+</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.operatorButton, operator === '-' && styles.selectedOperator]}
            onPress={() => handleOperation('-')}
          >
            <Text style={styles.operatorText}>-</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.operatorButton, operator === '*' && styles.selectedOperator]}
            onPress={() => handleOperation('*')}
          >
            <Text style={styles.operatorText}>×</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.actionContainer}>
          <TouchableOpacity
            style={styles.calculateButton}
            onPress={calculateResult}
          >
            <Text style={styles.calculateButtonText}>Calculer</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={styles.clearButton}
            onPress={clearAll}
          >
            <Text style={styles.clearButtonText}>Clear</Text>
          </TouchableOpacity>
        </View>

        {result !== '' && (
          <View style={styles.resultContainer}>
            <Text style={styles.resultLabel}>Résultat :</Text>
            <Text style={styles.resultText}>{result}</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContainer: {
    flexGrow: 1,
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#333',
  },
  inputContainer: {
    marginBottom: 20,
  },
  input: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 15,
    fontSize: 18,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  operatorContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 30,
  },
  operatorButton: {
    backgroundColor: '#4a90e2',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
  },
  selectedOperator: {
    backgroundColor: '#2c3e50',
  },
  operatorText: {
    fontSize: 30,
    color: 'white',
    fontWeight: 'bold',
  },
  actionContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  calculateButton: {
    flex: 1,
    backgroundColor: '#27ae60',
    padding: 18,
    borderRadius: 8,
    marginRight: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
  },
  clearButton: {
    flex: 1,
    backgroundColor: '#e74c3c',
    padding: 18,
    borderRadius: 8,
    marginLeft: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
  },
  calculateButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  clearButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  resultContainer: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 8,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  resultLabel: {
    fontSize: 18,
    color: '#666',
    marginBottom: 10,
  },
  resultText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
});

export default App;