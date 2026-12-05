import { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    Alert,
} from "react-native";
import { Input } from "@/components/input";
import { Button } from "@/components/button";
import { router } from "expo-router";
import { useSigaaAuth } from "@/contexts/SigaaAuthContext";

export default function IndexPage() {
    const { setCredentials } = useSigaaAuth();
    const [usuario, setUsuario] = useState("");
    const [password, setPassword] = useState("");

    function handleSignin() {
        if (!usuario.trim() || !password.trim()) {
            Alert.alert("Campos obrigatórios", "Informe seu usuário e senha do SIGAA.");
            return;
        }

        setCredentials(usuario, password);
        setPassword(""); // limpa variável local após guardar no contexto em memória
        router.navigate("/home");
    }

    return (
        <KeyboardAvoidingView
            style={{ flex: 1, backgroundColor: "#FFFCF5" }}
            behavior={Platform.select({ ios: "padding", android: "height" })}
        >
            <ScrollView
                contentContainerStyle={styles.mainContainer}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={true}
            >
                <View style={styles.welcome}>
                    <Text style={styles.title}>Bem-vindo(a)!</Text>
                </View>

                <View style={styles.card}>
                    <Input
                        placeholder="Usuário SIGAA"
                        autoCapitalize="none"
                        autoCorrect={false}
                        value={usuario}
                        onChangeText={setUsuario}
                    />
                    <Input
                        placeholder="Senha"
                        secureTextEntry
                        value={password}
                        onChangeText={setPassword}
                    />
                    <Button label="Entrar" onPress={handleSignin} />

                    <Text style={styles.footerText}>
                        <Text style={styles.highlightedText}>Atenção!</Text> Utilize as credenciais do{" "}
                        <Text style={styles.highlightedText}>SIGAA</Text>.
                    </Text>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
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