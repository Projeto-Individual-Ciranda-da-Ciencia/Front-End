import { useEffect, useState } from "react";
import { View, Text, ActivityIndicator, TouchableOpacity, StyleSheet } from "react-native";
import { Feather } from "@expo/vector-icons";
import { getHorarios } from "@/services/api";

interface Aula {
    id: string;
    time: string;
    name: string;
    room: string;
}

interface DiaSchedule {
    id: string;
    day: string;
    classes: Aula[];
}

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
    const [schedule, setSchedule] = useState<DiaSchedule[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let active = true;

        async function loadSchedule() {
            try {
                setLoading(true);
                setError(null);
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

    return (
        <View style={styles.card}>
            {schedule.map((item, index) => (
                <DayAccordion
                    key={item.id}
                    data={item}
                    isInitiallyOpen={index === 0}
                />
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
});