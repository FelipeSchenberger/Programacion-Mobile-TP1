import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { StyleSheet, Text, View, Pressable } from 'react-native';

export default function App() {
  const [count, setCount] = useState(0);
  const [isDark, setIsDark] = useState(false);

  const theme = isDark ? darkTheme : lightTheme;

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar style={isDark ? "light" : "dark"} />
      <View style={[styles.card, { backgroundColor: theme.card }]}>
        <Text style={[styles.counter, { color: theme.text }]}>{count}</Text>
        <View style={styles.buttonRow}>
          <Pressable
            style={({ pressed }) => [
              styles.button,
              { backgroundColor: theme.button, opacity: pressed ? 0.7 : 1 },
            ]}
            onPress={() => setCount(count + 1)}
          >
            <Text style={[styles.buttonText, { color: theme.buttonText }]}>+1</Text>
          </Pressable>
          <Pressable
            style={({ pressed }) => [
              styles.button,
              { backgroundColor: theme.button, opacity: pressed ? 0.7 : 1 },
            ]}
            onPress={() => setCount(0)}
          >
            <Text style={[styles.buttonText, { color: theme.buttonText }]}>Reset</Text>
          </Pressable>
          <Pressable
            style={({ pressed }) => [
              styles.button,
              { backgroundColor: theme.button, opacity: pressed ? 0.7 : 1 },
            ]}
            onPress={() => setIsDark(!isDark)}
          >
            <Text style={[styles.buttonText, { color: theme.buttonText }]}>Toggle</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const lightTheme = {
  background: '#f2f2f2',
  card: '#fff',
  text: '#222',
  button: '#007AFF',
  buttonText: '#fff',
};

const darkTheme = {
  background: '#1d0b48ff',
  card: '#2b1452ff',
  text: '#fff',
  button: '#3a2165ff',
  buttonText: '#fff',
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    padding: 32,
    borderRadius: 16,
    alignItems: 'center',
    width: '90%',
    maxWidth: 340,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  counter: {
    fontSize: 64,
    fontWeight: 'bold',
    marginBottom: 32,
    textAlign: 'center',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginHorizontal: 4,
    minWidth: 70,
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '600',
  },
});
