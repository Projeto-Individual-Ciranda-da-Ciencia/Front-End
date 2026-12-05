import { useEffect, useState } from "react";
import {
    View,
    Text,
    ActivityIndicator,
    TouchableOpacity,
    Modal,
    TextInput,
    StyleSheet,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { getHorarios, syncHorariosSigaa, DiaSchedule } from "@/services/api";
import { useSigaaAuth } from "@/contexts/SigaaAuthContext";

interface DayAccordionProps {
    data: DiaSchedule;
    isInitiallyOpen?: boolean;
}

function DayAccordion({ data, isInitiallyOpen = false }: DayAccordionProps) {
    const [isOpen, setIsOpen] = useState(isInitiallyOpen);

    return (
        <View style={styles.dayContainer}>
            <TouchableOpacity
                style={styles.dayHeader}
                onPress={() => setIsOpen(!isOpen)}
                activeOpacity={0.7}
            >
                <Feather name={isOpen ? "chevron-up" : "chevron-down"} size={24} color="#000" />
                <Text style={styles.dayTitle}>{data.day}</Text>
            </TouchableOpacity>

            {isOpen && (
                <View>
                    {data.classes.length > 0 ? (
                        data.classes.map((aula) => (
                            <View key={aula.id} style={styles.classItem}>
                                <Text style={styles.timeText}>{aula.time}</Text>
                                <Text style={styles.classText}>{aula.name}</Text>
                                <Text style={styles.roomText}>{aula.room}</Text>
                            </View>
                        ))
                    ) : (
                        <Text style={styles.emptyText}>Nenhuma aula programada.</Text>
                    )}
                </View>
            )}
        </View>
    );
}

export default function HorariosScreen() {
    const { credentials, setCredentials } = useSigaaAuth();

    const [schedule, setSchedule] = useState<DiaSchedule[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [syncing, setSyncing] = useState(false);
    const [modalVisible, setModalVisible] = useState(false);
    const [tempLogin, setTempLogin] = useState("");
    const [tempSenha, setTempSenha] = useState("");
    const [syncError, setSyncError] = useState<string | null>(null);

    useEffect(() => {
        let active = true;

        async function loadSchedule() {
            try {
                setLoading(true);
                setError(null);

                if (credentials?.login && credentials?.senha) {
                    try {
                        const synced = await syncHorariosSigaa(credentials.login, credentials.senha);
                        if (active) {
                            setSchedule(synced);
                            return;
                        }
                    } catch {
                        // Se falhar na sincronização automática, tenta carregar os horários padrão como fallback
                    }
                }

                const data: DiaSchedule[] = await getHorarios();
                if (active) {
                    setSchedule(data);
                }
            } catch (err) {
                if (active) {
                    setError(err instanceof Error ? err.message : "Erro ao buscar horários.");
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        }

        loadSchedule();
        return () => {
            active = false;
        };
    }, [credentials?.login, credentials?.senha]);

    async function executarSincronizacao(loginUsar: string, senhaUsar: string) {
        try {
            setSyncing(true);
            setSyncError(null);
            const synced = await syncHorariosSigaa(loginUsar.trim(), senhaUsar);
            setSchedule(synced);
            setModalVisible(false);
            setTempSenha("");
        } catch (err) {
            const msg = err instanceof Error ? err.message : "Falha ao sincronizar com o SIGAA.";
            if (modalVisible) {
                setSyncError(msg);
            } else {
                setError(msg);
            }
        } finally {
            setSyncing(false);
        }
    }

    function handleSyncPress() {
        setSyncError(null);
        if (credentials?.login && credentials?.senha) {
            executarSincronizacao(credentials.login, credentials.senha);
        } else {
            setTempLogin(credentials?.login ?? "");
            setTempSenha("");
            setModalVisible(true);
        }
    }

    function handleModalConfirm() {
        if (!tempLogin.trim() || !tempSenha.trim()) {
            setSyncError("Informe usuário e senha do SIGAA.");
            return;
        }
        setCredentials(tempLogin, tempSenha);
        executarSincronizacao(tempLogin, tempSenha);
    }

    if (loading) {
        return (
            <View style={styles.card}>
                <ActivityIndicator size="large" color="#000" />
            </View>
        );
    }

    if (error) {
        return (
            <View style={styles.card}>
                <Text style={styles.emptyText}>{error}</Text>
            </View>
        );
    }

    return (
        <View style={styles.card}>
            <View style={styles.headerActions}>
                <TouchableOpacity
                    style={styles.syncButton}
                    onPress={handleSyncPress}
                    disabled={syncing}
                    activeOpacity={0.75}
                >
                    {syncing ? (
                        <ActivityIndicator size="small" color="#000" />
                    ) : (
                        <Feather name="refresh-cw" size={16} color="#000" />
                    )}
                    <Text style={styles.syncButtonText}>
                        {syncing ? "Sincronizando..." : "Sincronizar SIGAA"}
                    </Text>
                </TouchableOpacity>
            </View>

            {schedule.map((item, index) => (
                <DayAccordion key={item.id} data={item} isInitiallyOpen={index === 0} />
            ))}

            <Modal
                visible={modalVisible}
                transparent
                animationType="fade"
                onRequestClose={() => {
                    setTempSenha("");
                    setModalVisible(false);
                }}
            >
                <View style={styles.modalBackdrop}>
                    <View style={styles.modalCard}>
                        <Text style={styles.modalTitle}>Credenciais do SIGAA</Text>
                        <TextInput
                            style={styles.modalInput}
                            placeholder="Usuário SIGAA"
                            autoCapitalize="none"
                            autoCorrect={false}
                            value={tempLogin}
                            onChangeText={setTempLogin}
                            editable={!syncing}
                        />
                        <TextInput
                            style={styles.modalInput}
                            placeholder="Senha"
                            secureTextEntry
                            value={tempSenha}
                            onChangeText={setTempSenha}
                            editable={!syncing}
                        />
                        {syncError ? <Text style={styles.modalError}>{syncError}</Text> : null}

                        <View style={styles.modalButtons}>
                            <TouchableOpacity
                                onPress={() => {
                                    setTempSenha("");
                                    setModalVisible(false);
                                }}
                                disabled={syncing}
                            >
                                <Text style={styles.cancelText}>Cancelar</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={styles.confirmButton}
                                onPress={handleModalConfirm}
                                disabled={syncing}
                            >
                                <Text style={styles.confirmText}>Sincronizar</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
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
    headerActions: {
        flexDirection: "row",
        justifyContent: "flex-end",
        marginBottom: 16,
    },
    syncButton: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        backgroundColor: "#EFECE2",
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 20,
    },
    syncButtonText: {
        fontSize: 13,
        fontWeight: "600",
        color: "#000",
    },
    dayContainer: {
        marginBottom: 24,
    },
    dayHeader: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        marginBottom: 12,
    },
    dayTitle: {
        fontSize: 24,
        fontWeight: "600",
    },
    timeText: {
        fontSize: 14,
        fontWeight: "normal",
        width: "28%",
    },
    classText: {
        fontSize: 14,
        fontWeight: "normal",
        textAlign: "center",
        width: "44%",
    },
    roomText: {
        fontSize: 14,
        fontWeight: "normal",
        textAlign: "right",
        width: "28%",
    },
    classItem: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingLeft: 32,
        marginBottom: 32,
    },
    emptyText: {
        fontSize: 14,
        color: "#888",
        fontStyle: "italic",
        paddingLeft: 40,
        marginTop: 4,
    },
    modalBackdrop: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.45)",
        justifyContent: "center",
        padding: 24,
    },
    modalCard: {
        backgroundColor: "#FCFAF4",
        borderRadius: 24,
        padding: 20,
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: "bold",
        marginBottom: 12,
    },
    modalInput: {
        backgroundColor: "#FFF",
        borderWidth: 1,
        borderColor: "#DDD",
        borderRadius: 12,
        paddingHorizontal: 12,
        paddingVertical: 10,
        marginBottom: 10,
    },
    modalError: {
        color: "#B00020",
        fontSize: 12,
        marginBottom: 8,
    },
    modalButtons: {
        flexDirection: "row",
        justifyContent: "flex-end",
        alignItems: "center",
        gap: 14,
        marginTop: 6,
    },
    cancelText: {
        color: "#555",
        fontSize: 14,
    },
    confirmButton: {
        backgroundColor: "#000",
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 12,
    },
    confirmText: {
        color: "#FFF",
        fontWeight: "600",
        fontSize: 14,
    },
});