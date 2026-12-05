import { useEffect, useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    Alert,
    TouchableOpacity,
    ActivityIndicator,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { Input } from "@/components/input";
import { Button } from "@/components/button";
import { router } from "expo-router";
import { useSigaaAuth } from "@/contexts/SigaaAuthContext";

export default function IndexPage() {
    const { credentials, isRestoring, setCredentials } = useSigaaAuth();

    const [usuario, setUsuario] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(true);

    useEffect(() => {
        if (!isRestoring && credentials?.login && credentials?.senha) {
            router.replace("/home");
        }
    }, [isRestoring, credentials]);

    async function handleSignin() {
        if (!usuario.trim() || !password.trim()) {
            Alert.alert("Campos obrigatórios", "Informe seu usuário e senha do SIGAA.");
            return;
        }

        await setCredentials(usuario, password, rememberMe);
        setPassword("");
        router.replace("/home");
    }

    if (isRestoring) {
        return (
            <View style={[styles.mainContainer, { justifyContent: "center", alignItems: "center" }]}>
                <ActivityIndicator size="large" color="#000" />
            </View>
        );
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

                    <View style={styles.passwordWrapper}>
                        <Input
                            placeholder="Senha"
                            secureTextEntry={!showPassword}
                            value={password}
                            onChangeText={setPassword}
                        />
                        <TouchableOpacity
                            style={styles.eyeButton}
                            onPress={() => setShowPassword((prev) => !prev)}
                            activeOpacity={0.7}
                        >
                            <Feather name={showPassword ? "eye-off" : "eye"} size={20} color="#505860" />
                        </TouchableOpacity>
                    </View>

                    <TouchableOpacity
                        style={styles.rememberRow}
                        onPress={() => setRememberMe((prev) => !prev)}
                        activeOpacity={0.7}
                    >
                        <Feather
                            name={rememberMe ? "check-square" : "square"}
                            size={20}
                            color="#000"
                        />
                        <Text style={styles.rememberText}>Lembrar meu acesso</Text>
                    </TouchableOpacity>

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
    card: {
        backgroundColor: "#FFFCF5",
        gap: 16,
        marginTop: 16,
        paddingTop: 48,
        paddingBottom: 128,
        padding: 32,
        borderTopLeftRadius: 50,
        borderTopRightRadius: 50,
        borderWidth: 2,
        borderColor: "#000000",
        borderBottomWidth: 0,
    },
    welcome: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingVertical: 40,
    },
    title: {
        fontSize: 32,
        fontWeight: "bold",
        fontFamily: "Arial",
        alignItems: "center",
    },
    passwordWrapper: {
        position: "relative",
        justifyContent: "center",
    },
    eyeButton: {
        position: "absolute",
        right: 16,
        padding: 4,
    },
    rememberRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        marginTop: 4,
    },
    rememberText: {
        fontSize: 14,
        color: "#333",
        fontWeight: "500",
    },
    footerText: {
        textAlign: "center",
        marginTop: 24,
        color: "#505860",
    },
    highlightedText: {
        color: "#FF0000",
    },
});