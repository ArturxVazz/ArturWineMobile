    import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, Alert } from 'react-native';

// --- COMPONENTE GLOBAL DO HEADER ---
const Header = () => (
  <View style={styles.header}>
    <Text style={styles.logo}>🍷 MANTO WINE</Text>
    <Text style={styles.sub}>Artur - ADS 4º Semestre</Text>
  </View>
);

// --- TELA 01: SPLASH/INÍCIO ---
export const SplashScreen = ({ navigation }) => (
  <SafeAreaView style={styles.container}>
    <Header />
    <View style={styles.center}>
      <TouchableOpacity style={styles.btnBranco} onPress={() => navigation.navigate('Login')}>
        <Text style={styles.btnTextoVerde}>ACESSAR A ADEGA</Text>
      </TouchableOpacity>
    </View>
  </SafeAreaView>
);

// --- TELA 02: LOGIN ---
export const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  const validarLogin = () => {
    if (!email || !senha) return Alert.alert('Erro', 'Preencha E-mail e Senha!');
    navigation.navigate('Vitrine'); // Vai para a tela que você já criou
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header />
      <View style={styles.center}>
        <TextInput style={styles.input} placeholder="E-mail" placeholderTextColor="#ddd" value={email} onChangeText={setEmail} />
        <TextInput style={styles.input} placeholder="Senha" placeholderTextColor="#ddd" secureTextEntry value={senha} onChangeText={setSenha} />
        <TouchableOpacity style={styles.btnBranco} onPress={validarLogin}>
          <Text style={styles.btnTextoVerde}>ENTRAR</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Cadastro')}><Text style={styles.link}>Cadastrar-se</Text></TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('EsqueciSenha')}><Text style={styles.link}>Esqueci a Senha</Text></TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

// --- TELA 03 e 04: CADASTRO E SUCESSO ---
export const CadastroScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirma, setConfirma] = useState('');

  const validarCadastro = () => {
    if (!email || !senha || !confirma) return Alert.alert('Erro', 'Preencha todos os campos vazios!');
    if (senha !== confirma) return Alert.alert('Erro', 'As senhas não batem!');
    navigation.navigate('SucessoCadastro');
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header />
      <View style={styles.center}>
        <TextInput style={styles.input} placeholder="E-mail" placeholderTextColor="#ddd" value={email} onChangeText={setEmail} />
        <TextInput style={styles.input} placeholder="Senha" placeholderTextColor="#ddd" secureTextEntry value={senha} onChangeText={setSenha} />
        <TextInput style={styles.input} placeholder="Confirme a Senha" placeholderTextColor="#ddd" secureTextEntry value={confirma} onChangeText={setConfirma} />
        <TouchableOpacity style={styles.btnBranco} onPress={validarCadastro}>
          <Text style={styles.btnTextoVerde}>CADASTRAR</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export const SucessoCadastroScreen = ({ navigation }) => (
  <SafeAreaView style={styles.container}>
    <Header />
    <View style={styles.center}>
      <Text style={styles.titulo}>Cadastro feito com sucesso!</Text>
      <TouchableOpacity style={styles.btnBranco} onPress={() => navigation.navigate('Vitrine')}>
        <Text style={styles.btnTextoVerde}>IR PARA A LOJA</Text>
      </TouchableOpacity>
    </View>
  </SafeAreaView>
);

// --- TELA 11 a 14: FLUXO DE RECUPERAÇÃO DE SENHA ---
export const EsqueciSenhaScreen = ({ navigation }) => (
  <SafeAreaView style={styles.container}>
    <Header />
    <View style={styles.center}>
      <TextInput style={styles.input} placeholder="Digite seu e-mail" placeholderTextColor="#ddd" />
      <TouchableOpacity style={styles.btnBranco} onPress={() => navigation.navigate('CodigoSenha')}>
        <Text style={styles.btnTextoVerde}>CONFIRMAR</Text>
      </TouchableOpacity>
    </View>
  </SafeAreaView>
);

export const CodigoSenhaScreen = ({ navigation }) => (
  <SafeAreaView style={styles.container}>
    <Header />
    <View style={styles.center}>
      <TextInput style={styles.input} placeholder="Código X-0000" placeholderTextColor="#ddd" keyboardType="numeric" />
      <TouchableOpacity style={styles.btnBranco} onPress={() => navigation.navigate('NovaSenha')}>
        <Text style={styles.btnTextoVerde}>CONFIRMAR</Text>
      </TouchableOpacity>
    </View>
  </SafeAreaView>
);

export const NovaSenhaScreen = ({ navigation }) => (
  <SafeAreaView style={styles.container}>
    <Header />
    <View style={styles.center}>
      <TextInput style={styles.input} placeholder="Digite a nova senha" placeholderTextColor="#ddd" secureTextEntry />
      <TextInput style={styles.input} placeholder="Redigite a nova senha" placeholderTextColor="#ddd" secureTextEntry />
      <TouchableOpacity style={styles.btnBranco} onPress={() => navigation.navigate('SucessoSenha')}>
        <Text style={styles.btnTextoVerde}>CONFIRMAR</Text>
      </TouchableOpacity>
    </View>
  </SafeAreaView>
);

export const SucessoSenhaScreen = ({ navigation }) => (
  <SafeAreaView style={styles.container}>
    <Header />
    <View style={styles.center}>
      <Text style={styles.titulo}>Nova senha criada com sucesso!</Text>
      <TouchableOpacity style={styles.btnBranco} onPress={() => navigation.navigate('Login')}>
        <Text style={styles.btnTextoVerde}>FAZER LOGIN</Text>
      </TouchableOpacity>
    </View>
  </SafeAreaView>
);

// --- ESTILOS ---
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FF6B6B' },
  header: { alignItems: 'center', marginTop: 40, marginBottom: 20 },
  logo: { fontSize: 24, fontWeight: 'bold', color: '#fff' },
  sub: { color: '#fff', fontSize: 12 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', width: '100%', paddingHorizontal: 20 },
  input: { width: '100%', borderBottomWidth: 1, borderBottomColor: '#fff', color: '#fff', marginBottom: 25, paddingVertical: 10, fontSize: 16 },
  btnBranco: { backgroundColor: '#fff', width: '100%', padding: 15, borderRadius: 8, alignItems: 'center', marginTop: 10 },
  btnTextoVerde: { color: '#FF6B6B', fontWeight: 'bold', fontSize: 16 },
  link: { color: '#fff', marginTop: 20, textDecorationLine: 'underline', fontSize: 16 },
  titulo: { color: '#fff', fontSize: 20, fontWeight: 'bold', marginBottom: 30, textAlign: 'center' }
});