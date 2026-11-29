import React from 'react';
import { Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

export default function PokemonCard({ nome, imagem, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image source={{ uri: imagem }} style={styles.img} />
      <Text style={styles.nome}>{nome}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f2f2f2',
    borderRadius: 10,
    padding: 10,
    marginVertical: 5,
  },
  img: { width: 60, height: 60, marginRight: 15 },
  nome: { fontSize: 18, textTransform: 'capitalize' },
});