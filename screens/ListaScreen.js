import React, { useState, useEffect } from 'react';
import { View, TextInput, FlatList, ActivityIndicator, StyleSheet } from 'react-native';
import PokemonCard from '../components/PokemonCard';

export default function ListaScreen({ navigation }) {
  const [pokemons, setPokemons] = useState([]);
  const [busca, setBusca] = useState('');
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    fetch('https://pokeapi.co/api/v2/pokemon?limit=151')
      .then((res) => res.json())
      .then((dados) => {
        const lista = dados.results.map((p, index) => ({
          nome: p.name,
          id: index + 1,
          imagem: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${index + 1}.png`,
        }));
        setPokemons(lista);
      })
      .catch((erro) => console.log(erro))
      .finally(() => setCarregando(false));
  }, []);

  const filtrados = pokemons.filter((p) =>
    p.nome.toLowerCase().includes(busca.toLowerCase())
  );

  if (carregando) return <ActivityIndicator size="large" style={{ flex: 1 }} />;

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Buscar pokémon..."
        value={busca}
        onChangeText={setBusca}
      />
      <FlatList
        data={filtrados}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <PokemonCard
            nome={item.nome}
            imagem={item.imagem}
            onPress={() => navigation.navigate('Detalhes', { nome: item.nome, id: item.id })}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10, marginBottom: 10 },
});