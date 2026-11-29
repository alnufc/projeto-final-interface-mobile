import React, { useState, useEffect } from 'react';
import { View, TextInput, FlatList, ActivityIndicator, StyleSheet, ScrollView, TouchableOpacity, Text, Keyboard, Platform} from 'react-native';
import PokemonCard from '../components/PokemonCard';

const GERACOES = [
  { id: 'todas', label: 'Todas', inicio: 1, fim: 1025 },
  { id: '1', label: 'Gen 1', inicio: 1, fim: 151 },
  { id: '2', label: 'Gen 2', inicio: 152, fim: 251 },
  { id: '3', label: 'Gen 3', inicio: 252, fim: 386 },
  { id: '4', label: 'Gen 4', inicio: 387, fim: 493 },
  { id: '5', label: 'Gen 5', inicio: 494, fim: 649 },
  { id: '6', label: 'Gen 6', inicio: 650, fim: 721 },
  { id: '7', label: 'Gen 7', inicio: 722, fim: 809 },
  { id: '8', label: 'Gen 8', inicio: 810, fim: 905 },
  { id: '9', label: 'Gen 9', inicio: 906, fim: 1025 },
];

export default function ListaScreen({ navigation }) {
  const [pokemons, setPokemons] = useState([]);
  const [busca, setBusca] = useState('');
  const [geracaoSelecionada, setGeracaoSelecionada] = useState(GERACOES[0]);
  const [carregando, setCarregando] = useState(true);
  const [alturaTeclado, setAlturaTeclado] = useState(0);

  useEffect(() => {
    const eventoMostrar = Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
    const eventoEsconder = Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';

    const showSub = Keyboard.addListener(eventoMostrar, (e) => {
      setAlturaTeclado(e.endCoordinates.height);
    });
    const hideSub = Keyboard.addListener(eventoEsconder, () => {
      setAlturaTeclado(0);
    });

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  useEffect(() => {
    fetch('https://pokeapi.co/api/v2/pokemon?limit=1025')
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

  const filtrados = pokemons.filter((p) => {
    const bateNome = p.nome.toLowerCase().includes(busca.toLowerCase());
    const bateGeracao =
      p.id >= geracaoSelecionada.inicio && p.id <= geracaoSelecionada.fim;
    return bateNome && bateGeracao;
  });

  if (carregando) return <ActivityIndicator size="large" style={{ flex: 1 }} />;

  return (
    <View style={[styles.container, { paddingBottom: alturaTeclado }]}>
      <FlatList
        style={styles.lista}
        data={filtrados}
        keyExtractor={(item) => String(item.id)}
        keyboardShouldPersistTaps="handled"
        renderItem={({ item }) => (
          <PokemonCard
            nome={item.nome}
            imagem={item.imagem}
            onPress={() =>
              navigation.navigate('Detalhes', { nome: item.nome, id: item.id })
            }
          />
        )}
      />

      <View style={styles.rodapeControles}>
        <View style={styles.filtrosWrapper}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filtrosContainer}
          >
            {GERACOES.map((gen) => {
              const ativo = geracaoSelecionada.id === gen.id;
              return (
                <TouchableOpacity
                  key={gen.id}
                  style={[styles.chip, ativo && styles.chipAtivo]}
                  onPress={() => setGeracaoSelecionada(gen)}
                >
                  <Text style={[styles.chipTexto, ativo && styles.chipTextoAtivo]}>
                    {gen.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        <TextInput
          style={styles.input}
          placeholder="Buscar pokémon..."
          value={busca}
          onChangeText={setBusca}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  lista: {
    flex: 1,
    paddingHorizontal: 10,
  },
  rodapeControles: {
    backgroundColor: '#fff',
    paddingHorizontal: 10,
    paddingTop: 10,
    paddingBottom: 12,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  filtrosWrapper: {
    marginBottom: 8,
  },
  filtrosContainer: {
    gap: 8,
    paddingVertical: 2,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: '#eee',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  chipAtivo: {
    backgroundColor: '#e3350d',
    borderColor: '#e3350d',
  },
  chipTexto: {
    fontSize: 13,
    fontWeight: '600',
    color: '#333',
  },
  chipTextoAtivo: {
    color: '#fff',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    backgroundColor: '#f9f9f9',
  },
});