import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, SafeAreaView, Alert, FlatList } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

const Stack = createStackNavigator();

// --- 1. DADOS MOCKADOS ---
const PRODUTOS = Array.from({ length: 20 }, (_, i) => ({
  id: i.toString(),
  nome: `Artur Wine Especial #${i + 1}`,
  preco: `R$ ${(Math.random() * 100 + 50).toFixed(2)}`,
  desc: 'Um vinho selecionado com a curadoria Artur Wine para a sua adega tecnológica.'
}));

// --- 2. HEADER OBRIGATÓRIO ---
const HeaderComp = () => (
  <View style={styles.header}>
    <Text style={styles.logoText}>🍷 ARTUR WINE</Text>
    <Text style={styles.nomeAluno}>Artur - ADS 4º Semestre</Text>
  </View>
);

const ScreenContainer = ({ children }) => (
  <SafeAreaView style={styles.container}>
    <HeaderComp />
    {children}
  </SafeAreaView>
);

// --- 3. TELAS DE FLUXO DE ENTRADA ---
const HomeScreen = ({ navigation }) => (
  <ScreenContainer>
    <View style={styles.center}>
      <TouchableOpacity style={styles.btnBranco} onPress={() => navigation.navigate('Login')}>
        <Text style={styles.btnBrancoTexto}>ENTRAR</Text>
      </TouchableOpacity>
    </View>
  </ScreenContainer>
);

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [errors, setErrors] = useState({});

  const validate = () => {
    let newErrors = {};
    if (!email) newErrors.email = 'O e-mail não pode estar vazio.';
    else if (!email.includes('@') || !email.includes('.')) newErrors.email = 'Formato de e-mail inválido.';
    if (!senha) newErrors.senha = 'A senha não pode estar vazia.';
    else if (senha.length < 5) newErrors.senha = 'A senha deve ter mais de 4 caracteres.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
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
        <TouchableOpacity style={styles.btnBranco} onPress={() => validate() && navigation.navigate('Vitrine')}>
          <Text style={styles.btnBrancoTexto}>LOGIN</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Cadastro')}><Text style={styles.link}>Cadastrar-se</Text></TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Recuperar01')}><Text style={styles.link}>Esqueci a Senha</Text></TouchableOpacity>
      </View>
    </ScreenContainer>
  );
};

const CadastroScreen = ({ navigation }) => {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmaSenha, setConfirmaSenha] = useState('');
  const [errors, setErrors] = useState({});

  const validate = () => {
    let newErrors = {};
    if (!nome) newErrors.nome = 'O nome não pode estar vazio.';
    if (!email) newErrors.email = 'O e-mail não pode estar vazio.';
    else if (!email.includes('@')) newErrors.email = 'Formato de e-mail inválido.';
    if (!senha) newErrors.senha = 'A senha não pode estar vazia.';
    else if (senha.length < 5) newErrors.senha = 'A senha deve ter mais de 4 caracteres.';
    if (senha !== confirmaSenha) newErrors.confirmaSenha = 'As senhas não conferem.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  return (
    <ScreenContainer>
      <View style={styles.form}>
        <View style={styles.inputContainer}><TextInput style={styles.input} placeholder="Nome Completo" value={nome} onChangeText={setNome} placeholderTextColor="#fff" />{errors.nome && <Text style={styles.errorText}>{errors.nome}</Text>}</View>
        <View style={styles.inputContainer}><TextInput style={styles.input} placeholder="E-mail" value={email} onChangeText={setEmail} placeholderTextColor="#fff" keyboardType="email-address" autoCapitalize="none" />{errors.email && <Text style={styles.errorText}>{errors.email}</Text>}</View>
        <View style={styles.inputContainer}><TextInput style={styles.input} placeholder="Senha" value={senha} onChangeText={setSenha} secureTextEntry placeholderTextColor="#fff" />{errors.senha && <Text style={styles.errorText}>{errors.senha}</Text>}</View>
        <View style={styles.inputContainer}><TextInput style={styles.input} placeholder="Confirme a senha" value={confirmaSenha} onChangeText={setConfirmaSenha} secureTextEntry placeholderTextColor="#fff" />{errors.confirmaSenha && <Text style={styles.errorText}>{errors.confirmaSenha}</Text>}</View>
        <TouchableOpacity style={styles.btnBranco} onPress={() => validate() && navigation.navigate('SucessoCadastro')}>
          <Text style={styles.btnBrancoTexto}>CADASTRAR</Text>
        </TouchableOpacity>
      </View>
    </ScreenContainer>
  );
};

const SucessoCadastroScreen = ({ navigation }) => (
  <ScreenContainer>
    <View style={styles.center}>
      <Text style={styles.titulo}>Cadastro feito com sucesso</Text>
      <TouchableOpacity style={styles.btnBranco} onPress={() => navigation.navigate('Vitrine')}>
        <Text style={styles.btnBrancoTexto}>Ir para a Loja</Text>  {/* <- IGUAL AO PROTÓTIPO */}
      </TouchableOpacity>
    </View>
  </ScreenContainer>
);

// --- 4. FLUXO DA LOJA E CHECKOUT (Telas atualizadas pela sua imagem) ---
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
        <Text style={styles.btnBrancoTexto}>Comprar</Text> {/* <- IGUAL AO PROTÓTIPO */}
      </TouchableOpacity>
    </View>
  </ScreenContainer>
);

const CarrinhoScreen = ({ navigation }) => (
  <ScreenContainer>
    <View style={styles.form}>
      <Text style={styles.titulo}>Resumo</Text>
      <TextInput style={styles.input} placeholder="Frete" placeholderTextColor="#fff" />
      <TouchableOpacity style={styles.btnBranco} onPress={() => navigation.navigate('Endereço')}>
        <Text style={styles.btnBrancoTexto}>Confirmar</Text> {/* <- IGUAL AO PROTÓTIPO */}
      </TouchableOpacity>
    </View>
  </ScreenContainer>
);

const EnderecoScreen = ({ navigation }) => (
  <ScreenContainer>
    <View style={styles.form}>
      <Text style={styles.titulo}>Endereço de Entrega</Text>
      <TextInput style={styles.input} placeholder="CEP" placeholderTextColor="#fff" />
      <TextInput style={styles.input} placeholder="Endereço" placeholderTextColor="#fff" />
      <TextInput style={styles.input} placeholder="Cidade" placeholderTextColor="#fff" />
      <TextInput style={styles.input} placeholder="Estado" placeholderTextColor="#fff" />
      <TouchableOpacity style={styles.btnBranco} onPress={() => navigation.navigate('Pagamento')}>
        <Text style={styles.btnBrancoTexto}>Comprar</Text> {/* <- IGUAL AO PROTÓTIPO */}
      </TouchableOpacity>
    </View>
  </ScreenContainer>
);

const PagamentoScreen = ({ navigation }) => (
  <ScreenContainer>
    <View style={styles.form}>
      <Text style={styles.titulo}>Forma de Pagamento</Text>
      <View style={styles.fakeButton}><Text style={styles.fakeButtonText}>Cartão de Crédito</Text></View>
      <View style={styles.fakeButton}><Text style={styles.fakeButtonText}>Pix</Text></View>
      <TouchableOpacity style={styles.btnBranco} onPress={() => navigation.navigate('SucessoCompra')}>
        <Text style={styles.btnBrancoTexto}>Confirmar</Text> {/* <- IGUAL AO PROTÓTIPO */}
      </TouchableOpacity>
    </View>
  </ScreenContainer>
);

const SucessoCompraScreen = ({ navigation }) => (
  <ScreenContainer>
    <View style={styles.center}>
      <Text style={styles.titulo}>Compra concluída com sucesso</Text>
      <TouchableOpacity style={styles.btnBranco} onPress={() => navigation.navigate('Home')}>
        <Text style={styles.btnBrancoTexto}>Voltar</Text> {/* <- IGUAL AO PROTÓTIPO */}
      </TouchableOpacity>
    </View>
  </ScreenContainer>
);

// --- 5. RECUPERAÇÃO DE SENHA ---
const RecuperarScreen = ({ navigation, title, next, btn }) => {
  const [dado, setDado] = useState('');
  return (
    <ScreenContainer>
      <View style={styles.center}>
        <Text style={styles.titulo}>{title}</Text>
        <TextInput style={styles.inputRecuperar} placeholder="Digite os dados..." value={dado} onChangeText={setDado} placeholderTextColor="#fff" />
        <TouchableOpacity style={styles.btnBranco} onPress={() => {
          if(!dado) Alert.alert('Erro', 'O campo não pode estar vazio!'); 
          else navigation.navigate(next);
        }}>
          <Text style={styles.btnBrancoTexto}>{btn}</Text>
        </TouchableOpacity>
      </View>
    </ScreenContainer>
  );
};

const SucessoSenhaScreen = ({ navigation }) => (
  <ScreenContainer>
    <View style={styles.center}>
      <Text style={styles.titulo}>Nova senha criada com sucesso</Text>
      <TouchableOpacity style={styles.btnBranco} onPress={() => navigation.navigate('Login')}>
        <Text style={styles.btnBrancoTexto}>Fazer Login</Text>
      </TouchableOpacity>
    </View>
  </ScreenContainer>
);

// --- NAVEGADOR PRINCIPAL ---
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
        <Stack.Screen name="Carrinho" component={CarrinhoScreen} />
        <Stack.Screen name="Endereço" component={EnderecoScreen} />
        <Stack.Screen name="Pagamento" component={PagamentoScreen} />
        <Stack.Screen name="SucessoCompra" component={SucessoCompraScreen} />
        <Stack.Screen name="Recuperar01" component={(p) => <RecuperarScreen {...p} title="Esqueci a Senha" next="Recuperar02" btn="Confirmar" />} />
        <Stack.Screen name="Recuperar02" component={(p) => <RecuperarScreen {...p} title="Código do Celular" next="Recuperar03" btn="Confirmar" />} />
        <Stack.Screen name="Recuperar03" component={(p) => <RecuperarScreen {...p} title="Nova Senha" next="Recuperar04" btn="Confirmar" />} />
        <Stack.Screen name="Recuperar04" component={SucessoSenhaScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// --- ESTILOS ---
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FF6B6B' }, 
  header: { padding: 20, alignItems: 'center', marginTop: 30 },
  logoText: { fontSize: 24, fontWeight: 'bold', color: '#fff' },
  nomeAluno: { fontSize: 12, color: '#fff' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  form: { flex: 1, justifyContent: 'center', alignItems: 'center', width: '100%', paddingHorizontal: 20 },
  inputContainer: { width: '80%', marginBottom: 15 },
  input: { height: 45, width: '100%', borderBottomWidth: 1, borderBottomColor: '#fff', color: '#fff', marginBottom: 10 },
  errorText: { color: '#4A0000', fontSize: 12, marginTop: 5, fontWeight: 'bold' }, 
  btnBranco: { backgroundColor: '#fff', paddingVertical: 12, paddingHorizontal: 40, borderRadius: 25, marginTop: 20 },
  btnBrancoTexto: { color: '#FF6B6B', fontWeight: 'bold' },
  link: { color: '#fff', marginTop: 15, textDecorationLine: 'underline' },
  card: { backgroundColor: 'rgba(255,255,255,0.2)', padding: 20, margin: 10, borderRadius: 10 },
  cardTitulo: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  cardPreco: { color: '#fff', fontSize: 16 },
  titulo: { color: '#fff', fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  desc: { color: '#fff', textAlign: 'center', marginBottom: 20 },
  inputRecuperar: { width: '80%', height: 45, borderBottomWidth: 1, borderBottomColor: '#fff', color: '#fff', marginBottom: 20 },
  fakeButton: { width: '80%', padding: 15, borderWidth: 1, borderColor: '#fff', borderRadius: 8, marginBottom: 10, alignItems: 'center' },
  fakeButtonText: { color: '#fff', fontWeight: 'bold' }
});