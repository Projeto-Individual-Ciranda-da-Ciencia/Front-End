import { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, ActivityIndicator, StyleSheet } from "react-native";
import { Feather } from "@expo/vector-icons";
import { getCardapio } from "@/services/api";

interface CategoriaMenu {
    title: string;
    items: string[];
}

interface DiaMenu {
    id: string;
    dateLabel: string;
    categories: CategoriaMenu[];
}

export default function CardapioScreen() {
    const [menuDays, setMenuDays] = useState<DiaMenu[]>([]);
    const [dayIndex, setDayIndex] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let active = true;

        async function loadMenu() {
            try {
                setLoading(true);
                setError(null);
                const data: DiaMenu[] = await getCardapio();
                if (active) {
                    setMenuDays(data);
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

    if (menuDays.length === 0) {
        return (
            <View style={styles.card}>
                <Text style={styles.emptyText}>Nenhum cardápio disponível.</Text>
            </View>
        );
    }

    const currentDay = menuDays[dayIndex];

    function handlePreviousDay() {
        if (dayIndex > 0) {
            setDayIndex(dayIndex - 1);
        }
    }

    function handleNextDay() {
        if (dayIndex < menuDays.length - 1) {
            setDayIndex(dayIndex + 1);
        }
    }

    return (
        <View style={styles.card}>
            <View style={styles.daySelectorContainer}>
                <TouchableOpacity onPress={handlePreviousDay} disabled={dayIndex === 0}>
                    <Feather name="arrow-left" size={24} color={dayIndex === 0 ? "#ccc" : "#000"} />
                </TouchableOpacity>

                <Text style={styles.daySelectorText}>{currentDay.dateLabel}</Text>

                <TouchableOpacity onPress={handleNextDay} disabled={dayIndex === menuDays.length - 1}>
                    <Feather name="arrow-right" size={24} color={dayIndex === menuDays.length - 1 ? "#ccc" : "#000"} />
                </TouchableOpacity>
            </View>

            {currentDay.categories.map((categoria, index) => (
                <View key={index} style={styles.categoryContainer}>
                    <Text style={styles.categoryTitle}>{categoria.title}</Text>

                    <View style={styles.itemsContainer}>
                        {categoria.items.map((item, itemIndex) => (
                            <Text key={itemIndex} style={styles.itemText}>{item}</Text>
                        ))}
                    </View>
                </View>
            ))}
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
        paddingTop: 32,
    },
    daySelectorContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 32,
        marginBottom: 32,
    },
    daySelectorText: {
        fontSize: 20,
        fontWeight: "bold",
        color: "#000",
    },
    categoryContainer: {
        marginBottom: 24,
    },
    categoryTitle: {
        fontSize: 20,
        fontWeight: "bold",
        color: "#000",
        marginBottom: 8,
    },
    itemsContainer: {
        alignItems: "center",
    },
    itemText: {
        fontSize: 16,
        color: "#333",
        marginBottom: 4,
    },
    emptyText: {
        fontSize: 14,
        color: "#888",
        fontStyle: "italic",
        textAlign: "center",
        marginTop: 12,
    },
});