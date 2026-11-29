import React, { useState, useEffect } from 'react';
import { View, Text, Image, Button, ActivityIndicator, StyleSheet } from 'react-native';

export default function DetalhesScreen({ route, navigation }) {
  const { nome, id } = route.params;
  const [dados, setDados] = useState(null);

  useEffect(() => {
    fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
      .then((res) => res.json())
      .then(setDados)
      .catch((erro) => console.log(erro));
  }, [id]);

  if (!dados) return <ActivityIndicator size="large" style={{ flex: 1 }} />;

  return (
    <View style={styles.container}>
      <Image
        source={{ uri: dados.sprites.other['official-artwork'].front_default }}
        style={styles.img}
      />
      <Text style={styles.nome}>{nome}</Text>
      <Text>Tipos: {dados.types.map((t) => t.type.name).join(', ')}</Text>
      <Text>Altura: {dados.height / 10} m</Text>
      <Text>Peso: {dados.weight / 10} kg</Text>
      <Text>Habilidades: {dados.abilities.map((a) => a.ability.name).join(', ')}</Text>
      <View style={{ marginTop: 20 }}>
        <Button title="Voltar" onPress={() => navigation.goBack()} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', padding: 20 },
  img: { width: 220, height: 220 },
  nome: { fontSize: 26, fontWeight: 'bold', textTransform: 'capitalize', marginVertical: 10 },
});