import { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Feather } from '@expo/vector-icons';

const MENU_DATA = [
    {
        id: "1",
        dateLabel: "Hoje",
        categories: [
            { title: "Select", items: ["Virado Paulista", "Frango a milanesa"] },
            { title: "Tradicional", items: ["Feijoada", "Frango"] },
            { title: "Vegetariano", items: ["Coxinha vegetariana"] },
            { title: "NaGrelha", items: ["Bife"] },
            { title: "Suco", items: ["Manga", "Uva"] },
            { title: "Sobremesa", items: ["Bolo"] },
        ]
    },
    {
        id: "2",
        dateLabel: "Amanhã",
        categories: [
            { title: "Tradicional", items: ["Iscas de Carne", "Linguiça"] },
            { title: "Vegetariano", items: ["Soja ao molho"] },
            { title: "Suco", items: ["Goiaba", "Acerola"] },
        ]
    }
];

export default function CardapioScreen() {
    const [dayIndex, setDayIndex] = useState(0);
    const currentDay = MENU_DATA[dayIndex];

    function handlePreviousDay() {
        if (dayIndex > 0) {
            setDayIndex(dayIndex - 1);
        }
    }

    function handleNextDay() {
        if (dayIndex < MENU_DATA.length - 1) {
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

                <TouchableOpacity onPress={handleNextDay} disabled={dayIndex === MENU_DATA.length - 1}>
                    <Feather name="arrow-right" size={24} color={dayIndex === MENU_DATA.length - 1 ? "#ccc" : "#000"} />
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
    }
});