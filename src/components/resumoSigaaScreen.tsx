import { View, Text, ActivityIndicator, StyleSheet } from "react-native";
import { Feather } from "@expo/vector-icons";
import { ResumoSigaaDTO } from "@/services/api";

interface ResumoSigaaScreenProps {
    resumo: ResumoSigaaDTO | null;
    loading: boolean;
    error: string | null;
}

export default function ResumoSigaaScreen({
                                              resumo,
                                              loading,
                                              error,
                                          }: ResumoSigaaScreenProps) {
    if (loading) {
        return (
            <View style={styles.card}>
                <ActivityIndicator size="large" color="#000" style={{ marginTop: 24 }} />
            </View>
        );
    }

    if (error) {
        return (
            <View style={styles.card}>
                <View style={styles.warningBanner}>
                    <Feather name="alert-circle" size={16} color="#B00020" />
                    <Text style={styles.warningText}>{error}</Text>
                </View>
            </View>
        );
    }

    const atualizacoes = resumo?.atualizacoes ?? [];
    const atividades = resumo?.atividades ?? [];

    return (
        <View style={styles.card}>
            {/* Seção de Próximas Atividades / Avaliações */}
            <View style={styles.section}>
                <View style={styles.sectionHeader}>
                    <Feather name="calendar" size={20} color="#000" />
                    <Text style={styles.sectionTitle}>Minhas Atividades</Text>
                </View>

                {atividades.length > 0 ? (
                    atividades.map((atv) => (
                        <View key={atv.id} style={styles.itemCard}>
                            <View style={styles.dateRow}>
                                <Text style={styles.dateBadge}>{atv.data}</Text>
                                {atv.prazoRelativo ? (
                                    <Text style={styles.prazoText}>{atv.prazoRelativo}</Text>
                                ) : null}
                            </View>

                            {atv.disciplina ? (
                                <Text style={styles.disciplinaText}>{atv.disciplina}</Text>
                            ) : null}

                            <Text style={styles.descricaoText}>{atv.descricao}</Text>
                        </View>
                    ))
                ) : (
                    <Text style={styles.emptyText}>Nenhuma atividade registrada.</Text>
                )}
            </View>

            {/* Seção de Últimas Atualizações das Turmas */}
            <View style={styles.section}>
                <View style={styles.sectionHeader}>
                    <Feather name="bell" size={20} color="#000" />
                    <Text style={styles.sectionTitle}>Últimas Atualizações</Text>
                </View>

                {atualizacoes.length > 0 ? (
                    atualizacoes.map((att) => (
                        <View key={att.id} style={styles.itemCard}>
                            <View style={styles.dateRow}>
                                <Text style={styles.disciplinaText}>{att.titulo}</Text>
                                {att.data ? (
                                    <Text style={styles.prazoText}>{att.data}</Text>
                                ) : null}
                            </View>
                            <Text style={styles.descricaoText}>{att.descricao}</Text>
                        </View>
                    ))
                ) : (
                    <Text style={styles.emptyText}>Nenhuma atualização recente.</Text>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        flex: 1,
        backgroundColor: "#FCFAF4",
        padding: 24,
        borderTopLeftRadius: 40,
        borderTopRightRadius: 40,
    },
    section: {
        marginBottom: 28,
    },
    sectionHeader: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        marginBottom: 14,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: "600",
        color: "#000",
    },
    itemCard: {
        backgroundColor: "#EFECE2",
        borderRadius: 16,
        padding: 14,
        marginBottom: 12,
        gap: 4,
    },
    dateRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 2,
    },
    dateBadge: {
        fontSize: 12,
        fontWeight: "bold",
        color: "#000",
        backgroundColor: "#E2DEC9",
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 8,
    },
    prazoText: {
        fontSize: 12,
        fontWeight: "600",
        color: "#B00020",
    },
    disciplinaText: {
        fontSize: 14,
        fontWeight: "bold",
        color: "#111",
    },
    descricaoText: {
        fontSize: 13,
        color: "#333",
        lineHeight: 18,
    },
    emptyText: {
        fontSize: 14,
        color: "#888",
        fontStyle: "italic",
        paddingLeft: 8,
    },
    warningBanner: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        backgroundColor: "#FDECEA",
        paddingHorizontal: 12,
        paddingVertical: 10,
        borderRadius: 12,
    },
    warningText: {
        flex: 1,
        fontSize: 12,
        color: "#B00020",
    },
});