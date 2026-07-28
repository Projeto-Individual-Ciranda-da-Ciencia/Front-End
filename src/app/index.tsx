import {useState} from "react";
import {View, Text, StyleSheet, ScrollView, KeyboardAvoidingView, Platform, Alert} from "react-native";
// Bibliotecas pessoais
import {Input} from "@/components/input";
import{Button} from "@/components/button";

export default function IndexPage(){
    const[email, setEmail] = useState("");
    const[password, setPassword] = useState("");

    function handleSignin(){

        if(!email.trim() || !password.trim()){
            return Alert.alert("Erro", "Email e senha não podem ser vazios.")
        }

        Alert.alert("Bem-vindo", `Login realizado com: ${email}`);
    }


    return(
        <KeyboardAvoidingView
            style={{ flex:1, backgroundColor: "#FFFCF5" }}
            behavior={Platform.select({ios: "padding", android:"height"})}>
            <ScrollView contentContainerStyle={styles.mainContainer} keyboardShouldPersistTaps="handled"  showsVerticalScrollIndicator={true}>

                    <View style={styles.welcome}>
                        <Text style={styles.title}>Bem-vindo(a)!</Text>
                    </View>

                    <View style={styles.card}>
                        <Input
                            placeholder="E-mail"
                            keyboardType="email-address"
                            onChangeText={setEmail}/>
                        <Input
                            placeholder="Senha"
                            secureTextEntry
                            onChangeText={setPassword}/>
                        <Button
                            label="Entrar"
                            onPress={handleSignin}/>

                        <Text style={styles.footerText}>
                            <Text style={styles.highlightedText}>Atenção!</Text> Utilize as credenciais do <Text style={styles.highlightedText}>SIGAA</Text>.
                        </Text>
                    </View>

            </ScrollView>
        </KeyboardAvoidingView>
    )
}

const styles = StyleSheet.create({
    mainContainer: {
        flexGrow: 1,
        backgroundColor: "#C8D5EC",
        justifyContent: "space-between",
    },
    card:{
        //background e tamanho do card
        backgroundColor:"#FFFCF5",
        gap:16,
        marginTop:16,
        paddingTop:48,
        paddingBottom:128,
        padding:32,
        //arrendondamento das bordas
        borderTopLeftRadius:50,
        borderTopRightRadius:50,
        //borda do card
        borderWidth:2,
        borderColor:"#000000",
        borderBottomWidth:0
    },
    welcome: {
        flex:1,
        justifyContent:'center',
        alignItems:'center',
        paddingVertical:40
    },
    title: {
        fontSize: 32,
        fontWeight: "bold",
        fontFamily:"Arial",
        alignItems: "center",
    },
    footerText:{
        textAlign:"center",
        marginTop:24,
        color:"#505860"
    },
    highlightedText:{
        color:"#FF0000"
    }


})