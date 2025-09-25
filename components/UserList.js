import { View, Text, Button, StyleSheet } from "react-native";

export default function UserList({users, onUserChanged}){
    //função para atualização de usuario (PUT)
    const updateUser= async(id) =>{
        try {
            const response = await fetch(`http://10.110.12.15:3000/users/${id}`,
                {
                    method: "PUT", 
                    headers: {"Content-Type":"application/json"},
                    body: JSON.stringify({
                        name: "Nome atualizado",
                        email:"Email atualizado"
                    })
            });
            await response.json();//Converte a resposta em formato JSON
            onUserChanged(); //Atualiza a lista de usuario
        } catch (error) {
            console.error("Error PUT: ", error.message);
        }
    }
    //Função para remover usuario (DELETE)
    const deleteUser = async (id) => {
        try {
            await fetch(`http://10.110.12.15:3000/users/${id}`,
                {
                    method: "DELETE"
            })
            onUserChanged();
        } catch (error) {
            console.error("ERROR DELETE: ", error.message);
        }
    };
    return(
        <View>
            {
                users.map((u)=>(
                    
                    <View key={u.id} style={styles.card}>
                        <Text style={styles.text}>{u.name} - {u.email}</Text>
                        <View style={styles.buttons}>
                            <Button title="Editar" onPress={()=> updateUser(u.id)}/>
                            <Button title="Delete" onPress={()=> deleteUser(u.id)} color="red" />
                            
                        </View>
                    </View>)
                    
                )
            }
        </View>
    )

}

const styles = StyleSheet.create({
    card:{
        padding:10,
        marginBottom:10,
        backgroundColor:"#f2f2f2",
        borderRadius:5
    },
    text:{
        fontSize:16,
        marginBottom: 5
    },
    buttons:{
        flexDirection: "row",
        justifyContent:"space-between"
    }
});