import React, { useState, useEffect } from 'react';
import { View, Text, Switch, TouchableOpacity, Image, StyleSheet } from 'react-native';

export default function TodoItem({ item, onDelete, onToggleDone }) {
  const [done, setDone] = useState(item.done);

  useEffect(() => {
    setDone(item.done);
  }, [item.done]);

  const toggleDone = () => {
    setDone(!done);
    onToggleDone(item.id, !done); 
  };

  return (
    <View style={styles.container}>
      <Switch value={done} onValueChange={toggleDone} />
      <Text style={[styles.text, { textDecorationLine: done ? 'line-through' : 'none' }]}>
        {item.content}
      </Text>
      <TouchableOpacity onPress={() => onDelete(item.id)}>
        <Image source={require('../assets/trash.png')} style={styles.icon} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  text: {
    marginLeft: 10,
    fontSize: 18,
  },
  icon: {
    height: 20,
    width: 20,
    marginLeft: 10,
  },
});
