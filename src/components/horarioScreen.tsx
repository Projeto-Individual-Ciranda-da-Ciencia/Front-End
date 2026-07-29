import { useState } from "react";
import {View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView} from "react-native";
import { Feather } from '@expo/vector-icons';

const SCHEDULE_DATA = [
    {
        id: "1",
        day: "Segunda",
        classes: [
            { id: "c1", time: "14:00 → 16:00", name: "Aprendizagem de Máquina", room: "Sala 39 - DC" },
            { id: "c2", time: "16:00 → 18:00", name: "Projeto de Desenvolvimento\nde Software", room: "Sala 41 - DC" },
        ]
    },
    {
        id: "2",
        day: "Terça",
        classes: [
            { id: "c3", time: "14:00 → 16:00", name: "Biologia Computacional", room: "Sala 39 - DC" },
            { id: "c4", time: "16:00 → 18:00", name: "Processamento de Imagens", room: "Sala 40 - DC" },
        ]
    },
    { id: "3", day: "Quarta", classes: [] },
    { id: "4", day: "Quinta", classes: [] },
    { id: "5", day: "Sexta", classes: [] },
    { id: "6", day: "Sábado", classes: [] },
];

// @ts-ignore
function DayAccordion({data, isInitiallyOpen = false}){
    const [isOpen, setIsOpen] = useState(isInitiallyOpen);

    return(
            <View>
                <TouchableOpacity
                    style={styles.dayHeader}
                    onPress={()=> setIsOpen(!isOpen)}
                    activeOpacity={0.7}>

                    <Feather name={isOpen ? "chevron-up" : "chevron-down"} size={24} color="#000" />
                    <Text style={styles.dayTitle}>{data.day}</Text>

                </TouchableOpacity>

                {isOpen && (
                    <View>
                        {data.classes.length > 0 ? (
                            data.classes.map((aula) => (
                                <View key={aula.id} style={styles.classItem}>
                                    <Text style={styles.timeText}>{aula.time}{" "}</Text>
                                    <Text style={styles.classText}>{aula.name}{" "}</Text>
                                    <Text style={styles.roomText}>{aula.room}{" "}</Text>
                                </View>
                            ))
                        ) : (
                            <Text style={styles.emptyText}>Nenhuma aula programada.</Text>
                        )}
                    </View>
                )
                }
            </View>
    )

}
export default function HorariosScreen() {
    return (
        <View style={styles.card}>
                {SCHEDULE_DATA.map((item, index) => (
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
        fontWeight: "semibold",
    },
    timeText:{
        fontSize: 14,
        fontWeight: "normal",
        width:"28%"
    },
    classText:{
        fontSize: 14,
        fontWeight: "normal",
        textAlign: "center",
        width:"44%"
    },
    roomText:{
        fontSize: 14,
        fontWeight: "normal",
        textAlign: "right",
        width:"28%"
    },
    classItem:{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingLeft:32,
        marginBottom:32
    },
    emptyText: {
        fontSize: 14,
        color: "#888",
        fontStyle: "italic",
        paddingLeft: 40,
        marginTop: 4,
    }

})