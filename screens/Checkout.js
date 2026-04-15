import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';

export default function Checkout({ navigation }) {
  const [cep, setCep] = useState('');
  const [rua, setRua] = useState('');

  const finalizar = () => {
    if (!cep || !rua) {
      Alert.alert("Erro", "Preencha o CEP e o Endereço corretamente!");
      return;
    }
    navigation.navigate('Pagamento');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>🍷 MANTO WINE</Text>
      <Text style={styles.sub}>Artur - ADS 4º Semestre</Text>
      
      <View style={styles.form}>
        <Text style={styles.label}>Dados de Entrega</Text>
        <TextInput 
          style={styles.input} 
          placeholder="CEP" 
          value={cep} 
          onChangeText={setCep} 
          keyboardType="numeric"
        />
        <TextInput 
          style={styles.input} 
          placeholder="Endereço Completo" 
          value={rua} 
          onChangeText={setRua} 
        />
        
        <TouchableOpacity style={styles.btn} onPress={finalizar}>
          <Text style={styles.btnTexto}>AVANÇAR PARA PAGAMENTO</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FF6B6B', alignItems: 'center', paddingTop: 60 },
  logo: { fontSize: 24, fontWeight: 'bold', color: '#fff' },
  sub: { color: '#fff', fontSize: 12, marginBottom: 40 },
  form: { width: '85%', backgroundColor: '#fff', padding: 20, borderRadius: 15 },
  label: { fontSize: 18, fontWeight: 'bold', color: '#FF6B6B', marginBottom: 15 },
  input: { borderBottomWidth: 1, borderBottomColor: '#ddd', marginBottom: 20, padding: 8 },
  btn: { backgroundColor: '#FF6B6B', padding: 15, borderRadius: 8, alignItems: 'center' },
  btnTexto: { color: '#fff', fontWeight: 'bold' }
});