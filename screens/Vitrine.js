import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';

const VINHOS = Array.from({ length: 20 }, (_, i) => ({
  id: i.toString(),
  nome: `Manto Wine Reserva #${i + 1}`,
  preco: `R$ ${(Math.random() * 100 + 50).toFixed(2)}`,
  tipo: i % 2 === 0 ? 'Tinto' : 'Branco'
}));

export default function Vitrine({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logo}>🍷 MANTO WINE</Text>
        <Text style={styles.sub}>Artur - ADS 4º Semestre</Text>
      </View>
      <FlatList
        data={VINHOS}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.card} 
            onPress={() => navigation.navigate('Detalhes', { produto: item })}
          >
            <View>
              <Text style={styles.nome}>{item.nome}</Text>
              <Text style={styles.tipo}>{item.tipo}</Text>
            </View>
            <Text style={styles.preco}>{item.preco}</Text>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FF6B6B' },
  header: { alignItems: 'center', padding: 20, marginTop: 20 },
  logo: { fontSize: 24, fontWeight: 'bold', color: '#fff' },
  sub: { color: '#fff', fontSize: 12 },
  card: { 
    backgroundColor: '#fff', 
    marginHorizontal: 20, 
    marginVertical: 8, 
    padding: 15, 
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  nome: { fontSize: 16, fontWeight: 'bold', color: '#FF6B6B' },
  tipo: { fontSize: 12, color: '#666' },
  preco: { fontSize: 16, fontWeight: 'bold', color: '#4A0000' }
});