import React, { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, Pressable, FlatList, TouchableOpacity, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'TASKS_V1';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    loadTasks();
  }, []);

  useEffect(() => {
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const loadTasks = async () => {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    if (data) setTasks(JSON.parse(data));
  };

  const addTask = () => {
    const title = input.trim();
    if (!title) return;
    setTasks([
      ...tasks,
      { id: Date.now().toString(), title, completed: false }
    ]);
    setInput('');
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    ));
  };

  const removeTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const filteredTasks = tasks.filter(t => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  const completedCount = tasks.filter(t => t.completed).length;

  const renderItem = ({ item }) => (
    <TouchableOpacity
      onPress={() => toggleTask(item.id)}
      onLongPress={() => {
        removeTask(item.id);
        Alert.alert('Borrado con éxito');
      }}
      style={[
        styles.task,
        item.completed && styles.taskCompleted
      ]}
    >
      <Text style={[
        styles.taskText,
        item.completed && styles.taskTextCompleted
      ]}>
        {item.title}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <Text style={styles.title}>To-Do List</Text>
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Agregar tarea..."
          value={input}
          onChangeText={setInput}
          onSubmitEditing={addTask}
          returnKeyType="done"
        />
        <Pressable style={styles.addBtn} onPress={addTask}>
          <Text style={styles.addBtnText}>+</Text>
        </Pressable>
      </View>
      <View style={styles.filters}>
        {['all', 'active', 'completed'].map(f => (
          <Pressable
            key={f}
            style={[
              styles.filterBtn,
              filter === f && styles.filterBtnActive
            ]}
            onPress={() => setFilter(f)}
          >
            <Text style={[
              styles.filterText,
              filter === f && styles.filterTextActive
            ]}>
              {f === 'all' ? 'Todas' : f === 'active' ? 'Activas' : 'Completadas'}
            </Text>
          </Pressable>
        ))}
      </View>
      <Text style={styles.counter}>
        Total: {tasks.length} | Completadas: {completedCount}
      </Text>
      <FlatList
        data={filteredTasks}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        style={{ width: '100%' }}
        contentContainerStyle={{ paddingBottom: 40 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f8ff',
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#222',
  },
  inputRow: {
    flexDirection: 'row',
    marginBottom: 16,
    width: '100%',
  },
  input: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 18,
    borderWidth: 1,
    borderColor: '#ddd',
    height: 44,
  },
  addBtn: {
    marginLeft: 8,
    backgroundColor: '#007AFF',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    width: 44,
    height: 44,
  },
  addBtnText: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
  },
  filters: {
    flexDirection: 'row',
    marginBottom: 8,
    gap: 8,
  },
  filterBtn: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: '#eee',
    marginHorizontal: 2,
  },
  filterBtnActive: {
    backgroundColor: '#007AFF',
  },
  filterText: {
    color: '#333',
    fontWeight: '500',
  },
  filterTextActive: {
    color: '#fff',
  },
  counter: {
    marginBottom: 8,
    color: '#555',
    fontSize: 16,
  },
  task: {
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 8,
    marginBottom: 8,
    marginHorizontal: 2,
    elevation: 1,
  },
  taskCompleted: {
    backgroundColor: '#d1ffd6',
  },
  taskText: {
    fontSize: 18,
    color: '#222',
  },
  taskTextCompleted: {
    textDecorationLine: 'line-through',
    color: '#888',
  },
});