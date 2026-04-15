import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, SafeAreaView, Alert, FlatList } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

const Stack = createStackNavigator();

// --- 1. DADOS (20 PRODUTOS) ---
const PRODUTOS = Array.from({ length: 20 }, (_, i) => ({
  id: i.toString(),
  nome: `Artur Wine Especial #${i + 1}`,
  preco: `R$ ${(Math.random() * 100 + 50).toFixed(2)}`,
  desc: 'Um vinho selecionado com a curadoria Artur Wine para a sua adega tecnológica.'
}));

// --- 2. COMPONENTE DE HEADER (REQUISITO: NOME + LOGO EM TODAS AS TELAS) ---
const HeaderComp = () => (
  <View style={styles.header}>
    <Text style={styles.logoText}>🍷 ARTUR WINE</Text>
    <Text style={styles.nomeAluno}>Artur - ADS 4º Semestre</Text>
  </View>
);

// --- 3. TEMPLATE DE TELA BASE ---
const ScreenContainer = ({ children }) => (
  <SafeAreaView style={styles.container}>
    <HeaderComp />
    {children}
  </SafeAreaView>
);

// --- 4. DEFINIÇÃO DAS TELAS COM VALIDAÇÃO ---

// 01. Início/Splash
const HomeScreen = ({ navigation }) => (
  <ScreenContainer>
    <View style={styles.center}>
      <TouchableOpacity style={styles.btnBranco} onPress={() => navigation.navigate('Login')}>
        <Text style={styles.btnBrancoTexto}>ENTRAR</Text>
      </TouchableOpacity>
    </View>
  </ScreenContainer>
);

// 02. Login (COM VALIDAÇÃO)
const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [errors, setErrors] = useState({});

  const validate = () => {
    let newErrors = {};
    if (!email) {
      newErrors.email = 'O e-mail não pode estar vazio.';
    } else if (!email.includes('@') || !email.includes('.')) {
      newErrors.email = 'Formato de e-mail inválido.';
    }

    if (!senha) {
      newErrors.senha = 'A senha não pode estar vazia.';
    } else if (senha.length < 5) {
      newErrors.senha = 'A senha deve ter mais de 4 caracteres.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = () => {
    if (validate()) {
      navigation.navigate('Vitrine');
    }
  };

  return (
    <ScreenContainer>
      <View style={styles.form}>
        <View style={styles.inputContainer}>
          <TextInput style={styles.input} placeholder="E-mail" value={email} onChangeText={setEmail} placeholderTextColor="#fff" keyboardType="email-address" autoCapitalize="none" />
          {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}
        </View>
        <View style={styles.inputContainer}>
          <TextInput style={styles.input} placeholder="Senha" value={senha} onChangeText={setSenha} secureTextEntry placeholderTextColor="#fff" />
          {errors.senha && <Text style={styles.errorText}>{errors.senha}</Text>}
        </View>
        <TouchableOpacity style={styles.btnBranco} onPress={handleLogin}>
          <Text style={styles.btnBrancoTexto}>LOGIN</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Cadastro')}><Text style={styles.link}>Cadastrar-se</Text></TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Recuperar01')}><Text style={styles.link}>Esqueci a Senha</Text></TouchableOpacity>
      </View>
    </ScreenContainer>
  );
};

// 03. Cadastro (COM VALIDAÇÃO COMPLETA)
const CadastroScreen = ({ navigation }) => {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmaSenha, setConfirmaSenha] = useState('');
  const [errors, setErrors] = useState({});

  const validate = () => {
    let newErrors = {};
    if (!nome) newErrors.nome = 'O nome não pode estar vazio.';
    
    if (!email) {
      newErrors.email = 'O e-mail não pode estar vazio.';
    } else if (!email.includes('@')) {
      newErrors.email = 'Formato de e-mail inválido.';
    }

    if (!senha) {
      newErrors.senha = 'A senha não pode estar vazia.';
    } else if (senha.length < 5) {
      newErrors.senha = 'A senha deve ter mais de 4 caracteres.';
    }

    if (senha !== confirmaSenha) {
      newErrors.confirmaSenha = 'As senhas não conferem.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCadastro = () => {
    if (validate()) {
      Alert.alert('Sucesso', 'Cadastro realizado!');
      navigation.navigate('SucessoCadastro');
    }
  };

  return (
    <ScreenContainer>
      <View style={styles.form}>
        <View style={styles.inputContainer}>
          <TextInput style={styles.input} placeholder="Nome Completo" value={nome} onChangeText={setNome} placeholderTextColor="#fff" />
          {errors.nome && <Text style={styles.errorText}>{errors.nome}</Text>}
        </View>
        <View style={styles.inputContainer}>
          <TextInput style={styles.input} placeholder="E-mail" value={email} onChangeText={setEmail} placeholderTextColor="#fff" keyboardType="email-address" autoCapitalize="none" />
          {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}
        </View>
        <View style={styles.inputContainer}>
          <TextInput style={styles.input} placeholder="Senha" value={senha} onChangeText={setSenha} secureTextEntry placeholderTextColor="#fff" />
          {errors.senha && <Text style={styles.errorText}>{errors.senha}</Text>}
        </View>
        <View style={styles.inputContainer}>
          <TextInput style={styles.input} placeholder="Confirme a senha" value={confirmaSenha} onChangeText={setConfirmaSenha} secureTextEntry placeholderTextColor="#fff" />
          {errors.confirmaSenha && <Text style={styles.errorText}>{errors.confirmaSenha}</Text>}
        </View>
        <TouchableOpacity style={styles.btnBranco} onPress={handleCadastro}>
          <Text style={styles.btnBrancoTexto}>CADASTRAR</Text>
        </TouchableOpacity>
      </View>
    </ScreenContainer>
  );
};

// 04-14 (As outras 11 telas MOCK continuam como no seu código para navegação)
const SucessoCadastroScreen = ({ navigation }) => (
  <ScreenContainer>
    <View style={styles.center}>
      <Text style={styles.titulo}>Conta Criada!</Text>
      <TouchableOpacity style={styles.btnBranco} onPress={() => navigation.navigate('Vitrine')}>
        <Text style={styles.btnBrancoTexto}>IR PARA A LOJA</Text>
      </TouchableOpacity>
    </View>
  </ScreenContainer>
);

const VitrineScreen = ({ navigation }) => (
  <ScreenContainer>
    <FlatList 
      data={PRODUTOS}
      keyExtractor={item => item.id}
      renderItem={({ item }) => (
        <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('Detalhes', { item })}>
          <Text style={styles.cardTitulo}>{item.nome}</Text>
          <Text style={styles.cardPreco}>{item.preco}</Text>
        </TouchableOpacity>
      )}
    />
  </ScreenContainer>
);

const DetalhesScreen = ({ route, navigation }) => (
  <ScreenContainer>
    <View style={styles.center}>
      <Text style={styles.titulo}>{route.params.item.nome}</Text>
      <Text style={styles.desc}>{route.params.item.desc}</Text>
      <Text style={styles.cardPreco}>{route.params.item.preco}</Text>
      <TouchableOpacity style={styles.btnBranco} onPress={() => navigation.navigate('Carrinho')}>
        <Text style={styles.btnBrancoTexto}>COMPRAR</Text>
      </TouchableOpacity>
    </View>
  </ScreenContainer>
);

const GenericNext = ({ navigation, title, next }) => (
  <ScreenContainer>
    <View style={styles.center}>
      <Text style={styles.titulo}>{title}</Text>
      <TouchableOpacity style={styles.btnBranco} onPress={() => navigation.navigate(next)}>
        <Text style={styles.btnBrancoTexto}>AVANÇAR</Text>
      </TouchableOpacity>
    </View>
  </ScreenContainer>
);

const RecuperarScreen = ({ navigation, title, next, btn }) => {
  const [dado, setDado] = useState('');

  const validarRecuperacao = () => {
    if (!dado) {
      Alert.alert('Erro', 'O campo não pode estar vazio!');
      return;
    }
    navigation.navigate(next);
  };

  return (
    <ScreenContainer>
      <View style={styles.center}>
        <Text style={styles.titulo}>{title}</Text>
        <TextInput style={styles.inputRecuperar} placeholder="Digite os dados..." value={dado} onChangeText={setDado} placeholderTextColor="#fff" />
        <TouchableOpacity style={styles.btnBrancoRecuperar} onPress={validarRecuperacao}>
          <Text style={styles.btnBrancoTexto}>{btn}</Text>
        </TouchableOpacity>
      </View>
    </ScreenContainer>
  );
};

// --- APP COMPONENT ---
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Cadastro" component={CadastroScreen} />
        <Stack.Screen name="SucessoCadastro" component={SucessoCadastroScreen} />
        <Stack.Screen name="Vitrine" component={VitrineScreen} />
        <Stack.Screen name="Detalhes" component={DetalhesScreen} />
        <Stack.Screen name="Carrinho" component={(p) => <GenericNext {...p} title="Seu Carrinho" next="Endereço" />} />
        <Stack.Screen name="Endereço" component={(p) => <GenericNext {...p} title="Dados de Entrega" next="Pagamento" />} />
        <Stack.Screen name="Pagamento" component={(p) => <GenericNext {...p} title="Forma de Pagamento" next="SucessoCompra" />} />
        <Stack.Screen name="SucessoCompra" component={(p) => <GenericNext {...p} title="Pedido Concluído!" next="Home" />} />
        <Stack.Screen name="Recuperar01" component={(p) => <RecuperarScreen {...p} title="Recuperar Senha" next="Recuperar02" btn="ENVIAR CÓDIGO" />} />
        <Stack.Screen name="Recuperar02" component={(p) => <RecuperarScreen {...p} title="Código do Celular" next="Recuperar03" btn="VALIDAR" />} />
        <Stack.Screen name="Recuperar03" component={(p) => <RecuperarScreen {...p} title="Nova Senha" next="Recuperar04" btn="ALTERAR" />} />
        <Stack.Screen name="Recuperar04" component={(p) => <GenericNext {...p} title="Senha Alterada!" next="Login" />} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// --- ESTILOS CORREÇÃO E ATUALIZAÇÃO ---
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FF6B6B' }, // COR OBRIGATÓRIA
  header: { padding: 20, alignItems: 'center', marginTop: 30 },
  logoText: { fontSize: 24, fontWeight: 'bold', color: '#fff' },
  nomeAluno: { fontSize: 12, color: '#fff' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  form: { flex: 1, justifyContent: 'center', alignItems: 'center', width: '100%', paddingHorizontal: 20 },
  inputContainer: { width: '80%', marginBottom: 15 },
  input: { height: 45, borderBottomWidth: 1, borderBottomColor: '#fff', color: '#fff' },
  errorText: { color: '#4A0000', fontSize: 12, marginTop: 5 }, // Cor vinho escuro para contraste
  btnBranco: { backgroundColor: '#fff', paddingVertical: 12, paddingHorizontal: 40, borderRadius: 25, marginTop: 20 },
  btnBrancoRecuperar: { backgroundColor: '#fff', paddingVertical: 12, paddingHorizontal: 40, borderRadius: 25 },
  btnBrancoTexto: { color: '#FF6B6B', fontWeight: 'bold' },
  link: { color: '#fff', marginTop: 15, textDecorationLine: 'underline' },
  card: { backgroundColor: 'rgba(255,255,255,0.2)', padding: 20, margin: 10, borderRadius: 10 },
  cardTitulo: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  cardPreco: { color: '#fff', fontSize: 16 },
  titulo: { color: '#fff', fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  desc: { color: '#fff', textAlign: 'center', marginBottom: 20 },
  inputRecuperar: { width: '80%', height: 45, borderBottomWidth: 1, borderBottomColor: '#fff', color: '#fff', marginBottom: 20 },
});