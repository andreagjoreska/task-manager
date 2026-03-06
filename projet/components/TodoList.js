import React, { useState } from 'react';
import { View, Text, FlatList, TextInput, Button, StyleSheet } from 'react-native';
import TodoItem from './TodoItem'; 
import todoData from '../Helpers/todoData';

export default function TodoList() {
  const [todos, setTodos] = useState(todoData);
  const [count, setCount] = useState(todoData.filter(item => item.done).length);
  const [newTodoText, setNewTodoText] = useState('');
  const [filter, setFilter] = useState('all');

  const updateCount = (newTodos) => {
    setCount(newTodos.filter(item => item.done).length);
  };

  const deleteTodo = (id) => {
    const newTodos = todos.filter(item => item.id !== id);
    setTodos(newTodos);
    updateCount(newTodos); 
  };

  const addNewTodo = (newTodoText) => {
    if (!newTodoText) return;

    const newTodo = {
      id: Math.max(...todos.map(item => item.id)) + 1,
      content: newTodoText,
      done: false,
    };
    const newTodos = [...todos, newTodo];
    setTodos(newTodos);
    updateCount(newTodos); 
  };

  const handleAddTodo = () => {
    addNewTodo(newTodoText);
    setNewTodoText(''); 
  };

  const handleToggleDone = (id, done) => {
    const newTodos = todos.map(todo =>
      todo.id === id ? { ...todo, done } : todo
    );
    setTodos(newTodos);
    updateCount(newTodos);
  };

  const checkAll = () => {
    const newTodos = todos.map(item => ({ ...item, done: true }));
    setTodos(newTodos);
    updateCount(newTodos); 
  };

  const uncheckAll = () => {
    const newTodos = todos.map(item => ({ ...item, done: false }));
    setTodos(newTodos);
    updateCount(newTodos); 
  };

  const filterTasks = (filter) => {
    if (filter === 'done') {
      return todos.filter(todo => todo.done);
    }
    if (filter === 'pending') {
      return todos.filter(todo => !todo.done);
    }
    return todos;
  };

  const filteredTodos = filterTasks(filter);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>To-do List</Text>
      <Text style={styles.count}>Tâches réalisées: {count}</Text>

      <View style={styles.filterButtons}>
        <Button title="Tout cocher" onPress={checkAll} />
        <Button title="Tout décocher" onPress={uncheckAll} />
        <Button title="Tâches terminées" onPress={() => setFilter('done')} />
        <Button title="Tâches en cours" onPress={() => setFilter('pending')} />
        <Button title="Tout afficher" onPress={() => setFilter('all')} />
      </View>

      <TextInput
        style={styles.input}
        onChangeText={setNewTodoText}
        value={newTodoText}
        placeholder="Ajouter une tâche"
        onSubmitEditing={handleAddTodo}
      />
      <Button title="Ajouter" onPress={handleAddTodo} />

      <FlatList
        data={filteredTodos}
        renderItem={({ item }) => (
          <TodoItem
            item={item}
            onDelete={deleteTodo}
            onToggleDone={handleToggleDone} 
          />
        )}
        keyExtractor={item => item.id.toString()}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 40,
    paddingLeft: 20,
    paddingRight: 20,
    flex: 1,
  },
  header: {
    fontSize: 24,
    marginBottom: 10,
  },
  count: {
    fontSize: 18,
    marginBottom: 10,
  },
  input: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    marginBottom: 10,
    paddingLeft: 10,
    width: '100%',
  },
  filterButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
});
