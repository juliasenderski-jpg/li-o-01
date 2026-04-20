import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ClimaCard({ titulo, valor }) {
  return (
    <View style={styles.card}>
      <Text style={styles.titulo}>{titulo}</Text>
      <Text style={styles.valor}>{valor}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    padding: 15,
    marginVertical: 5,
    backgroundColor: '#eee',
    borderRadius: 8,
  },
  titulo: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  valor: {
    fontSize: 18,
  },
});
SUA_API_KEY