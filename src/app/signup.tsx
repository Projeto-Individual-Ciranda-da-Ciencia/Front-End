import {View, Text, StyleSheet, Image, ScrollView, KeyboardAvoidingView, Platform, Alert} from "react-native";
import {Link} from "expo-router";
// Bibliotecas pessoais
import {Input} from "@/components/input";
import{Button} from "@/components/button";
import {useState} from "react";

export default function SignUp(){
    const[nome, setNome] = useState("");
    const[email, setEmail] = useState("");
    const[password, setPassword] = useState("");
    const[passwordConfirm, setPasswordConfirm] = useState("");
    const[emailError, setEmailError] = useState(false);
    const regexEmail=/^[^\s@]+@[^\s@]+\.[^\s@]+$/

    function handleSignup(){
        if(!nome.trim() || !email.trim() || !password.trim() || !passwordConfirm.trim()){
            return Alert.alert("Erro", "Os dados não devem ser vazios.")
        }

        if(!regexEmail.test(email)){
            setEmailError(true)
            return Alert.alert("Erro", "O e-mail digitado é inválido.")
        }

        if(password != passwordConfirm){
            return Alert.alert("Erro", "As senhas não são iguais.")
        }

        Alert.alert("Sucesso", `Contra criada com sucesso Sr. ${nome}`)
    }


    return(
        <KeyboardAvoidingView
            style={{ flex:1 }}
            behavior={Platform.select({ios: "padding", android:"height"})}
        >
            <ScrollView contentContainerStyle={{ flexGrow: 1}} keyboardShouldPersistTaps="handled"  showsVerticalScrollIndicator={true}>
                <View style={styles.container}>
                    <Image
                        source = {require("@/assets/signup_icon.png")}
                        style = {styles.illustration}
                    />

                    <Text style={styles.title}>Cadastre-se</Text>

                    <View style={styles.form}>
                        <Input
                            placeholder="Nome"
                            onChangeText={setNome}/>
                        <Input
                            placeholder="E-mail"
                            keyboardType="email-address"
                            autoCorrect={false}
                            autoCapitalize="none"
                            hasError={emailError}
                            onChangeText={(text) => {
                                setEmail(text);
                                setEmailError(false)}
                        }/>
                        <Input
                            placeholder="Senha"
                            secureTextEntry
                            onChangeText={setPassword}/>
                        <Input
                            placeholder="Confirmar senha"
                            secureTextEntry
                            onChangeText={setPasswordConfirm}/>
                        <Button
                            label="Cadastrar"
                            onPress={handleSignup}/>
                    </View>

                    <Text style={styles.footerText}>
                        Já tem uma conta?{" "}
                        <Link href="/" style={styles.footerLink}>
                            Autenticar-se.
                        </Link>
                    </Text>

                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    )
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        backgroundColor: "#FDFDFD",
        padding: 32
    },
    illustration: {
        width: "100%",
        height: 300,
        resizeMode:"contain",
        marginTop:62
    },
    title: {
        fontSize: 32,
        fontWeight: "bold",
    },
    subtitle: {
        fontSize: 16,
    },
    form:{
        marginTop:24,
        gap: 16
    },
    footerText:{
        textAlign:"center",
        marginTop:24,
        color:"#505860"
    },
    footerLink:{
        color:"#001b8f",
        fontWeight:700
    },
    inputErro:{
        borderColor:"red",
    }

})