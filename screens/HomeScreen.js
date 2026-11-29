import React from 'react';
import { View, Text, Button, Image, StyleSheet } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Image
        source={{ uri: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png' }}
        style={styles.img}
      />
      <Text style={styles.titulo}>Minha Pokédex</Text>
      <Button title="Ver Pokédex" onPress={() => navigation.navigate('Lista')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  img: { width: 200, height: 200, marginBottom: 20 },
  titulo: { fontSize: 28, fontWeight: 'bold', marginBottom: 20 },
});