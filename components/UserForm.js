import { useState } from "react";
import { View, TextInput, Button, StyleSheet } from "react-native";

export default function UserForm({onUserAdded}){
    const [name,setName] = useState(""); // var de estado do nome
    const [email,setEmail] = useState(""); //var de estado do email

    //Função para adicionar usuario (POST)
    const addUser = async()=>{
        //garantir em NÃO fazer post com as variaveis de estado em branco
        if(!name || !email) return;
        //inicio do POST
        try{
            const response = await fetch("http://10.110.12.15:3000/users",
                {
                    method: "POST", //inserir resgistro novo
                    headers:{"Content-Type":"application/json"},
                    body: JSON.stringify({name,email})
                }
            )
            setName("") //Limpa campo nome
            setEmail("") //Limpa campo email
            onUserAdded() //recarrega a lista de usuarios
        }catch(error){
            console.error("Erro ao adicionar usuario", error.message);
        }
    }
    //return do component userForm
    return(
        <View style={styles.form}>
            <TextInput 
                style={styles.input}
                placeholder="Nome"
                value={name}
                onChangeText={setName}//Atualiza a var 'name' com o conteudo digitado
            />
            <TextInput
                style={styles.input}
                placeholder="email"
                value={email}
                onChangeText={setEmail}//Atualiza a var 'email' com o conteudo digitado
            /> 
            <Button title="adicionar Usuário"
                onPress={addUser}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    form:{
        marginBottom:20
    },
    input:{
        borderWidth:1,
        borderBlockColor:"#ccc",
        padding:8,
        marginBottom:10,
        borderRadius: 5
    }
});