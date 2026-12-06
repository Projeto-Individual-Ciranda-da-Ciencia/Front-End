
import { useEffect, useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    StatusBar,
    ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";

import HorariosScreen from "@/components/horarioScreen";
import ResumoSigaaScreen from "@/components/resumoSigaaScreen";
import { useSigaaAuth } from "@/contexts/SigaaAuthContext";
import { syncResumoSigaa, ResumoSigaaDTO } from "@/services/api";

type AbaHome = "horarios" | "resumo";

function formatarPrimeiroNome(nomeOuLogin?: string): string {
    if (!nomeOuLogin || !nomeOuLogin.trim()) return "Estudante";

    const limpo = nomeOuLogin.trim();

    if (limpo.includes(" ")) {
        const primeiro = limpo.split(/\s+/)[0];
        return primeiro.charAt(0).toUpperCase() +
            primeiro.slice(1).toLowerCase();
    }

    const base = limpo.includes("@")
        ? limpo.split("@")[0]
        : limpo;

    const primeiro = base.split(/[.\_-]/)[0];

    if (!primeiro) return "Estudante";

    return primeiro.charAt(0).toUpperCase() +
        primeiro.slice(1).toLowerCase();
}

function valorDisponivel(valor?: string | null): boolean {
    return typeof valor === "string" && valor.trim().length > 0;
}

export default function Home() {
    const { credentials, clearCredentials } = useSigaaAuth();

    const [abaAtiva, setAbaAtiva] = useState<AbaHome>("horarios");
    const [resumo, setResumo] = useState<ResumoSigaaDTO | null>(null);
    const [loadingResumo, setLoadingResumo] = useState(false);
    const [erroResumo, setErroResumo] = useState<string | null>(null);

    useEffect(() => {
        let active = true;

        async function carregarResumo() {
            if (!credentials?.login || !credentials?.senha) return;

            try {
                setLoadingResumo(true);
                setErroResumo(null);

                const dados = await syncResumoSigaa(
                    credentials.login,
                    credentials.senha
                );

                if (active) {
                    setResumo(dados);

                    // Diagnóstico: permite verificar os dados recebidos
                    // do backend durante o desenvolvimento.
                    console.log(
                        "Dados do discente recebidos:",
                        dados?.discente
                    );
                }
            } catch (err) {
                if (active) {
                    setErroResumo(
                        err instanceof Error
                            ? err.message
                            : "Não foi possível carregar o resumo do SIGAA."
                    );
                }
            } finally {
                if (active) {
                    setLoadingResumo(false);
                }
            }
        }

        carregarResumo();

        return () => {
            active = false;
        };
    }, [credentials?.login, credentials?.senha]);

    async function handleLogout() {
        await clearCredentials();
        router.replace("/");
    }

    const discente = resumo?.discente;

    const nomeCompleto = valorDisponivel(discente?.nomeCompleto)
        ? discente.nomeCompleto.trim()
        : "";

    const nomeExibicao = formatarPrimeiroNome(
        nomeCompleto || credentials?.login
    );

    const possuiDadosDiscente = !!(
        valorDisponivel(discente?.nomeCompleto) ||
        valorDisponivel(discente?.matricula) ||
        valorDisponivel(discente?.curso) ||
        valorDisponivel(discente?.status) ||
        valorDisponivel(discente?.entrada) ||
        valorDisponivel(discente?.ira) ||
        valorDisponivel(discente?.mc) ||
        valorDisponivel(discente?.iea) ||
        valorDisponivel(discente?.integralizacao)
    );

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: "#FCFAF4" }}>
            <StatusBar
                barStyle="dark-content"
                backgroundColor="#EFEBDE"
            />

            {/* NAVEGAÇÃO SUPERIOR */}
            <View style={styles.navTop}>
                <TouchableOpacity
                    style={styles.navItem}
                    onPress={() => {}}
                >
                    <Feather name="home" size={18} color="#000" />
                    <Text
                        style={[
                            styles.navItemTextInactive,
                            styles.navItemTextSelected,
                        ]}
                    >
                        Horários
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.navItem}
                    onPress={() => router.push("/cardapio")}
                >
                    <MaterialCommunityIcons
                        name="coffee-outline"
                        size={18}
                        color="#333"
                    />
                    <Text style={styles.navItemTextInactive}>
                        Cardápio do RU
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.navItem}
                    onPress={handleLogout}
                >
                    <Feather name="arrow-right" size={18} color="#333" />
                    <Text style={styles.navItemTextInactive}>
                        Sair
                    </Text>
                </TouchableOpacity>
            </View>

            {/* CONTEÚDO PRINCIPAL */}
            <View style={{ flex: 1, backgroundColor: "#C8D5EC" }}>
                <ScrollView
                    contentContainerStyle={{ flexGrow: 1 }}
                    bounces={false}
                    overScrollMode="never"
                >
                    {/* SAUDAÇÃO */}
                    <Text style={styles.welcomeUserTitle}>
                        Olá, {nomeExibicao}!
                    </Text>

                    {/* CARREGAMENTO DO RESUMO */}
                    {loadingResumo && !resumo && (
                        <View style={styles.loadingContainer}>
                            <ActivityIndicator
                                size="small"
                                color="#344B70"
                            />
                            <Text style={styles.loadingText}>
                                Carregando informações acadêmicas...
                            </Text>
                        </View>
                    )}

                    {/* ERRO DO RESUMO */}
                    {erroResumo && (
                        <View style={styles.errorContainer}>
                            <Feather
                                name="alert-circle"
                                size={18}
                                color="#B42332"
                            />
                            <Text style={styles.errorText}>
                                {erroResumo}
                            </Text>
                        </View>
                    )}

                    {/* CARTÃO DE IDENTIFICAÇÃO DO DISCENTE */}
                    {possuiDadosDiscente && discente ? (
                        <View style={styles.profileCard}>

                            {/* NOME COMPLETO */}
                            {valorDisponivel(discente.nomeCompleto) ? (
                                <View style={styles.profileHeader}>
                                    <View style={styles.profileIcon}>
                                        <Feather
                                            name="user"
                                            size={22}
                                            color="#344B70"
                                        />
                                    </View>

                                    <View style={{ flex: 1 }}>
                                        <Text style={styles.profileTitle}>
                                            Dados do Discente
                                        </Text>

                                        <Text style={styles.fullName}>
                                            {discente.nomeCompleto}
                                        </Text>
                                    </View>
                                </View>
                            ) : null}

                            {/* CURSO */}
                            {valorDisponivel(discente.curso) ? (
                                <View style={styles.courseContainer}>
                                    <Feather
                                        name="book-open"
                                        size={17}
                                        color="#505860"
                                    />

                                    <View style={{ flex: 1 }}>
                                        <Text style={styles.statLabel}>
                                            Curso
                                        </Text>

                                        <Text style={styles.courseText}>
                                            {discente.curso}
                                        </Text>
                                    </View>
                                </View>
                            ) : null}

                            {/* MATRÍCULA, STATUS E ENTRADA */}
                            <View style={styles.academicInfo}>
                                {valorDisponivel(discente.matricula) ? (
                                    <View style={styles.academicInfoItem}>
                                        <Text style={styles.statLabel}>
                                            Matrícula
                                        </Text>
                                        <Text style={styles.statValue}>
                                            {discente.matricula}
                                        </Text>
                                    </View>
                                ) : null}

                                {valorDisponivel(discente.status) ? (
                                    <View style={styles.academicInfoItem}>
                                        <Text style={styles.statLabel}>
                                            Status
                                        </Text>
                                        <Text style={styles.statValue}>
                                            {discente.status}
                                        </Text>
                                    </View>
                                ) : null}

                                {valorDisponivel(discente.entrada) ? (
                                    <View style={styles.academicInfoItem}>
                                        <Text style={styles.statLabel}>
                                            Entrada
                                        </Text>
                                        <Text style={styles.statValue}>
                                            {discente.entrada}
                                        </Text>
                                    </View>
                                ) : null}
                            </View>

                            {/* ÍNDICES ACADÊMICOS */}
                            {(
                                valorDisponivel(discente.ira) ||
                                valorDisponivel(discente.mc) ||
                                valorDisponivel(discente.iea)
                            ) ? (
                                <View style={styles.indicesContainer}>
                                    <View style={styles.sectionTitleRow}>
                                        <Feather
                                            name="bar-chart-2"
                                            size={17}
                                            color="#344B70"
                                        />

                                        <Text style={styles.sectionTitle}>
                                            Índices Acadêmicos
                                        </Text>
                                    </View>

                                    <View style={styles.indicesGrid}>
                                        {valorDisponivel(discente.ira) ? (
                                            <View style={styles.indexItem}>
                                                <Text style={styles.indexLabel}>
                                                    IRA
                                                </Text>
                                                <Text style={styles.indexValue}>
                                                    {discente.ira}
                                                </Text>
                                                <Text style={styles.indexDescription}>
                                                    Rendimento acadêmico
                                                </Text>
                                            </View>
                                        ) : null}

                                        {valorDisponivel(discente.mc) ? (
                                            <View style={styles.indexItem}>
                                                <Text style={styles.indexLabel}>
                                                    MC
                                                </Text>
                                                <Text style={styles.indexValue}>
                                                    {discente.mc}
                                                </Text>
                                                <Text style={styles.indexDescription}>
                                                    Média de conclusão
                                                </Text>
                                            </View>
                                        ) : null}

                                        {valorDisponivel(discente.iea) ? (
                                            <View style={styles.indexItem}>
                                                <Text style={styles.indexLabel}>
                                                    IEA
                                                </Text>
                                                <Text style={styles.indexValue}>
                                                    {discente.iea}
                                                </Text>
                                                <Text style={styles.indexDescription}>
                                                    Eficiência acadêmica
                                                </Text>
                                            </View>
                                        ) : null}
                                    </View>
                                </View>
                            ) : null}

                            {/* INTEGRALIZAÇÃO */}
                            {valorDisponivel(discente.integralizacao) ? (
                                <View style={styles.progressContainer}>
                                    <View style={styles.sectionTitleRow}>
                                        <Feather
                                            name="trending-up"
                                            size={17}
                                            color="#344B70"
                                        />

                                        <Text style={styles.sectionTitle}>
                                            Integralização Curricular
                                        </Text>
                                    </View>

                                    <Text style={styles.progressValue}>
                                        {discente.integralizacao}
                                    </Text>
                                </View>
                            ) : null}
                        </View>
                    ) : null}

                    {/* RESUMO SEM DADOS */}
                    {!loadingResumo &&
                        resumo &&
                        !possuiDadosDiscente && (
                            <View style={styles.emptyProfile}>
                                <Feather
                                    name="info"
                                    size={20}
                                    color="#667085"
                                />

                                <Text style={styles.emptyProfileText}>
                                    As informações acadêmicas do discente
                                    não foram retornadas pelo SIGAA.
                                </Text>
                            </View>
                        )}

                    {/* ABAS */}
                    <View style={styles.subTabRow}>
                        <TouchableOpacity
                            style={[
                                styles.subTabButton,
                                abaAtiva === "horarios" &&
                                styles.subTabButtonActive,
                            ]}
                            onPress={() => setAbaAtiva("horarios")}
                            activeOpacity={0.75}
                        >
                            <Text
                                style={[
                                    styles.subTabText,
                                    abaAtiva === "horarios" &&
                                    styles.subTabTextActive,
                                ]}
                            >
                                Quadro de Horários
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[
                                styles.subTabButton,
                                abaAtiva === "resumo" &&
                                styles.subTabButtonActive,
                            ]}
                            onPress={() => setAbaAtiva("resumo")}
                            activeOpacity={0.75}
                        >
                            <Text
                                style={[
                                    styles.subTabText,
                                    abaAtiva === "resumo" &&
                                    styles.subTabTextActive,
                                ]}
                            >
                                Avisos e Atividades
                            </Text>
                        </TouchableOpacity>
                    </View>

                    {/* CONTEÚDO DAS ABAS */}
                    {abaAtiva === "horarios" ? (
                        <HorariosScreen />
                    ) : (
                        <ResumoSigaaScreen
                            resumo={resumo}
                            loading={loadingResumo}
                            error={erroResumo}
                        />
                    )}
                </ScrollView>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    navTop: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: "#EFEBDE",
        paddingHorizontal: 16,
        paddingVertical: 16,
    },

    navItemTextSelected: {
        fontWeight: "bold",
        fontSize: 16,
    },

    navItemTextInactive: {
        fontWeight: "normal",
        fontSize: 16,
    },

    navItem: {
        alignItems: "center",
        flexDirection: "row",
        gap: 6,
    },

    welcomeUserTitle: {
        fontSize: 28,
        fontWeight: "bold",
        alignSelf: "flex-start",
        paddingTop: 24,
        paddingHorizontal: 20,
        marginBottom: 12,
    },

    loadingContainer: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        marginHorizontal: 20,
        marginBottom: 16,
        padding: 14,
        backgroundColor: "#FCFAF4",
        borderRadius: 14,
    },

    loadingText: {
        fontSize: 13,
        color: "#505860",
    },

    errorContainer: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        marginHorizontal: 20,
        marginBottom: 16,
        padding: 14,
        backgroundColor: "#FCE8E8",
        borderRadius: 14,
    },

    errorText: {
        flex: 1,
        fontSize: 13,
        color: "#A51D32",
    },

    profileCard: {
        backgroundColor: "#FCFAF4",
        marginHorizontal: 20,
        marginBottom: 16,
        padding: 16,
        borderRadius: 18,
        gap: 16,
    },

    profileHeader: {
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
    },

    profileIcon: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: "#E8EDF6",
        alignItems: "center",
        justifyContent: "center",
    },

    profileTitle: {
        fontSize: 12,
        color: "#667085",
        fontWeight: "600",
        marginBottom: 3,
    },

    fullName: {
        fontSize: 15,
        fontWeight: "bold",
        color: "#20252B",
    },

    courseContainer: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        paddingVertical: 10,
        paddingHorizontal: 12,
        backgroundColor: "#F1F2EE",
        borderRadius: 12,
    },

    courseText: {
        flex: 1,
        fontSize: 13,
        color: "#303943",
        fontWeight: "600",
    },

    academicInfo: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
        gap: 12,
    },

    academicInfoItem: {
        flex: 1,
        minWidth: 90,
    },

    statLabel: {
        fontSize: 11,
        color: "#667085",
        fontWeight: "600",
    },

    statValue: {
        fontSize: 13,
        color: "#20252B",
        fontWeight: "bold",
        marginTop: 3,
    },

    indicesContainer: {
        borderTopWidth: 1,
        borderTopColor: "#E6E5DF",
        paddingTop: 14,
        gap: 12,
    },

    sectionTitleRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
    },

    sectionTitle: {
        fontSize: 14,
        fontWeight: "bold",
        color: "#344B70",
    },

    indicesGrid: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 10,
    },

    indexItem: {
        flex: 1,
        minWidth: 90,
        backgroundColor: "#EEF1F6",
        padding: 12,
        borderRadius: 12,
    },

    indexLabel: {
        fontSize: 11,
        fontWeight: "bold",
        color: "#667085",
    },

    indexValue: {
        fontSize: 21,
        fontWeight: "bold",
        color: "#20252B",
        marginTop: 4,
    },

    indexDescription: {
        fontSize: 10,
        color: "#667085",
        marginTop: 3,
    },

    progressContainer: {
        borderTopWidth: 1,
        borderTopColor: "#E6E5DF",
        paddingTop: 14,
        gap: 10,
    },

    progressValue: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#344B70",
    },

    emptyProfile: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        marginHorizontal: 20,
        marginBottom: 16,
        padding: 14,
        backgroundColor: "#FCFAF4",
        borderRadius: 14,
    },

    emptyProfileText: {
        flex: 1,
        fontSize: 13,
        color: "#667085",
    },

    subTabRow: {
        flexDirection: "row",
        marginHorizontal: 20,
        marginBottom: 16,
        backgroundColor: "rgba(252, 250, 244, 0.6)",
        borderRadius: 20,
        padding: 4,
    },

    subTabButton: {
        flex: 1,
        paddingVertical: 8,
        borderRadius: 16,
        alignItems: "center",
    },

    subTabButtonActive: {
        backgroundColor: "#FCFAF4",
    },

    subTabText: {
        fontSize: 14,
        fontWeight: "600",
        color: "#444",
    },

    subTabTextActive: {
        color: "#000",
        fontWeight: "bold",
    },
});
