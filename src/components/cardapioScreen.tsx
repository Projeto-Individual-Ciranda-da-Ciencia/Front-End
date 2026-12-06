import { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, ActivityIndicator, StyleSheet } from "react-native";
import { Feather } from "@expo/vector-icons";
import { getCardapio, CardapioSemanalDTO, DiaCardapioDTO } from "@/services/api";

type TipoRefeicao = "almoco" | "jantar";

export default function CardapioScreen() {
    const [cardapio, setCardapio] = useState<CardapioSemanalDTO | null>(null);
    const [tipoRefeicao, setTipoRefeicao] = useState<TipoRefeicao>("almoco");
    const [dayIndex, setDayIndex] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let active = true;

        async function loadMenu() {
            try {
                setLoading(true);
                setError(null);
                const data = await getCardapio();
                if (active) {
                    setCardapio(data);
                    setDayIndex(0);
                }
            } catch (err) {
                if (active) {
                    setError(err instanceof Error ? err.message : "Erro ao buscar cardápio.");
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        }

        loadMenu();
        return () => {
            active = false;
        };
    }, []);

    function handleSelectTipo(novoTipo: TipoRefeicao) {
        setTipoRefeicao(novoTipo);
        setDayIndex(0);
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

    const refeicaoAtual = tipoRefeicao === "almoco" ? cardapio?.almoco : cardapio?.jantar;
    const menuDays: DiaCardapioDTO[] = refeicaoAtual?.dias ?? [];

    if (!cardapio || menuDays.length === 0) {
        return (
            <View style={styles.card}>
                <Text style={styles.emptyText}>Nenhum cardápio disponível.</Text>
            </View>
        );
    }

    const safeIndex = Math.min(dayIndex, menuDays.length - 1);
    const currentDay: DiaCardapioDTO = menuDays[safeIndex];
    const dateHeader = currentDay.data
        ? `${currentDay.dia} • ${currentDay.data}`
        : currentDay.dia;

    function handlePreviousDay() {
        if (safeIndex > 0) {
            setDayIndex(safeIndex - 1);
        }
    }

    function handleNextDay() {
        if (safeIndex < menuDays.length - 1) {
            setDayIndex(safeIndex + 1);
        }
    }

    return (
        <View style={styles.card}>
            {cardapio.semana ? (
                <Text style={styles.weekSubtitle}>{cardapio.semana}</Text>
            ) : null}

            <View style={styles.mealSwitchContainer}>
                <TouchableOpacity
                    style={[
                        styles.mealButton,
                        tipoRefeicao === "almoco" && styles.mealButtonActive,
                    ]}
                    onPress={() => handleSelectTipo("almoco")}
                    activeOpacity={0.75}
                >
                    <Text
                        style={[
                            styles.mealButtonText,
                            tipoRefeicao === "almoco" && styles.mealButtonTextActive,
                        ]}
                    >
                        Almoço
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[
                        styles.mealButton,
                        tipoRefeicao === "jantar" && styles.mealButtonActive,
                    ]}
                    onPress={() => handleSelectTipo("jantar")}
                    activeOpacity={0.75}
                >
                    <Text
                        style={[
                            styles.mealButtonText,
                            tipoRefeicao === "jantar" && styles.mealButtonTextActive,
                        ]}
                    >
                        Jantar
                    </Text>
                </TouchableOpacity>
            </View>

            {refeicaoAtual?.horario ? (
                <Text style={styles.hoursText}>Horário: {refeicaoAtual.horario}</Text>
            ) : null}

            <View style={styles.daySelectorContainer}>
                <TouchableOpacity onPress={handlePreviousDay} disabled={safeIndex === 0}>
                    <Feather
                        name="arrow-left"
                        size={24}
                        color={safeIndex === 0 ? "#ccc" : "#000"}
                    />
                </TouchableOpacity>

                <Text style={styles.daySelectorText}>{dateHeader}</Text>

                <TouchableOpacity
                    onPress={handleNextDay}
                    disabled={safeIndex === menuDays.length - 1}
                >
                    <Feather
                        name="arrow-right"
                        size={24}
                        color={safeIndex === menuDays.length - 1 ? "#ccc" : "#000"}
                    />
                </TouchableOpacity>
            </View>

            {currentDay.feriado ? (
                <View style={styles.holidayBox}>
                    <Text style={styles.holidayTitle}>FERIADO</Text>
                    <Text style={styles.emptyText}>
                        Não haverá funcionamento do RU nesta data.
                    </Text>
                </View>
            ) : currentDay.itens.length === 0 ? (
                <Text style={styles.emptyText}>
                    Cardápio ainda não importado para este dia.
                </Text>
            ) : (
                currentDay.itens.map((item, index) => (
                    <View key={`${item.categoria}-${index}`} style={styles.categoryContainer}>
                        <Text style={styles.categoryTitle}>{item.categoria}</Text>
                        <View style={styles.itemsContainer}>
                            <Text style={styles.itemText}>{item.descricao}</Text>
                        </View>
                    </View>
                ))
            )}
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
        paddingTop: 28,
    },
    weekSubtitle: {
        fontSize: 13,
        fontWeight: "600",
        color: "#505860",
        textAlign: "center",
        marginBottom: 14,
    },
    mealSwitchContainer: {
        flexDirection: "row",
        backgroundColor: "#EFECE2",
        borderRadius: 20,
        padding: 4,
        marginBottom: 12,
    },
    mealButton: {
        flex: 1,
        paddingVertical: 8,
        borderRadius: 16,
        alignItems: "center",
    },
    mealButtonActive: {
        backgroundColor: "#000",
    },
    mealButtonText: {
        fontSize: 14,
        fontWeight: "600",
        color: "#333",
    },
    mealButtonTextActive: {
        color: "#FCFAF4",
    },
    hoursText: {
        fontSize: 13,
        color: "#505860",
        textAlign: "center",
        marginBottom: 20,
    },
    daySelectorContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 16,
        marginBottom: 28,
    },
    daySelectorText: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#000",
        textAlign: "center",
        flex: 1,
        marginHorizontal: 8,
    },
    holidayBox: {
        alignItems: "center",
        paddingVertical: 24,
    },
    holidayTitle: {
        fontSize: 20,
        fontWeight: "bold",
        color: "#B00020",
        marginBottom: 6,
    },
    categoryContainer: {
        marginBottom: 22,
    },
    categoryTitle: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#000",
        marginBottom: 6,
    },
    itemsContainer: {
        alignItems: "center",
    },
    itemText: {
        fontSize: 15,
        color: "#333",
        textAlign: "center",
        lineHeight: 21,
    },
    emptyText: {
        fontSize: 14,
        color: "#888",
        fontStyle: "italic",
        textAlign: "center",
        marginTop: 8,
    },
});