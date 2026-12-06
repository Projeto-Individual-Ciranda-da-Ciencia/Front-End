import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";
import CardapioScreen from "@/components/cardapioScreen";
import { useSigaaAuth } from "@/contexts/SigaaAuthContext";

export default function Cardapio() {
    const { clearCredentials } = useSigaaAuth();

    async function handleLogout() {
        await clearCredentials();
        router.replace("/");
    }

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: "#FCFAF4" }}>
            <StatusBar barStyle="dark-content" backgroundColor="#EFEBDE" />
            <View style={styles.navTop}>
                <TouchableOpacity style={styles.navItem} onPress={() => router.push("/home")}>
                    <Feather name="home" size={18} color="#333" />
                    <Text style={styles.navItemTextInactive}>Horários</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.navItem} onPress={() => {}}>
                    <MaterialCommunityIcons name="coffee-outline" size={18} color="#000" />
                    <Text style={[styles.navItemTextInactive, styles.navItemTextSelected]}>
                        Cardápio do RU
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.navItem} onPress={handleLogout}>
                    <Feather name="arrow-right" size={18} color="#333" />
                    <Text style={styles.navItemTextInactive}>Sair</Text>
                </TouchableOpacity>
            </View>

            <View style={{ flex: 1, backgroundColor: "#C8D5EC" }}>
                <View style={styles.blueBackground} />
                <ScrollView
                    contentContainerStyle={{ flexGrow: 1 }}
                    bounces={false}
                    overScrollMode="never"
                >
                    <Text style={styles.subTitle}>Cardápio do RU</Text>
                    <CardapioScreen />
                </ScrollView>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    navTop:{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: "#EFEBDE",
        paddingHorizontal: 16,
        paddingVertical: 16,
    },
    navItemTextSelected:{
        fontWeight: "bold",
        fontSize: 16,
    },
    navItemTextInactive:{
        fontWeight: "normal",
        fontSize: 16,
    },
    navItem:{
        alignItems: "center",
        flexDirection: "row",
        gap:6
    },
    welcomeUserTitle:{
        fontSize: 28,
        fontWeight: "bold",
        alignSelf: "flex-start",
        paddingTop:32,
        padding:16,
        marginBottom:64
    },
    subTitle:{
        fontSize: 28,
        fontWeight: "bold",
        alignSelf: "center",
        padding:16,
    },
    card:{
        flex: 1,
        backgroundColor: "#FCFAF4",
        padding: 24,
        borderTopLeftRadius: 40,
        borderTopRightRadius: 40,
    },
    blueBackground: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 200,
        backgroundColor: "#C8D5EC",
    },

})