import {
    StyleSheet,
    Text,
    TouchableOpacity,
    TouchableOpacityProps,
} from 'react-native'
import create = StyleSheet.create;

type ButtonProps = TouchableOpacityProps & {
    label: string
}

export function Button({label, ...rest}: ButtonProps){
    return(
        <TouchableOpacity style={styles.container} activeOpacity={0.7} {...rest}>
            <Text style={styles.label}>{label}</Text>
        </TouchableOpacity>
    )
}
const styles = StyleSheet.create({
    container: {
        width: '100%',
        height: 48,
        backgroundColor: "#374370",
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 32,
    },
    label: {
        color: 'white',
        fontSize: 16,
        fontWeight: "bold",

    },
})