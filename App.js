import { useEffect, useState } from 'react';
import { StyleSheet, Text, View, ScrollView } from 'react-native';
import UserForm from './components/UserForm';
import UserList from './components/UserList';

export default function App() {
  const [users, setUsers] = useState([]);// Armazenara lista de usuarios
  const [loading, setLoading] = useState(false);// armazenara estado de carga de usuarios

  //função para buscar a lista de usuarios (GET)
  const fetchUsers = async () => {
    try {
      setLoading(true); // ativa o indicador de carregamento
      //Faz a requisição GET ao json-server
      const response = await fetch("http://10.110.12.15:3000/users")
      //Converte a resposta em json
      const data = await response.json();
      //Atualiza a variavel de estado 'users' com a lista de usuarios
      setUsers(data);
    } catch (error) {
      console.error("Error GET: ", error.message);
    }finally{
      setLoading(false);
    }
  }

  // Executar a função fetchUsers ao carregar o App
  useEffect(()=> {
    fetchUsers();
  },[]); 
  return (
    <View style={styles.container}>
      <Text style={styles.title}>CRUD com fetch</Text>
      <UserForm onUserAdded={fetchUsers}/>
      <ScrollView>
        {loading?(
          <Text>Carregando...</Text>
        ): (
          <UserList users={users} onUserChanged={fetchUsers}/>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding:20,
    marginTop:40
  },
  title:{
    fontSize:22,
    fontWeight:"bold",
    marginTop:20
  }
});
