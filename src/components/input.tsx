import {TextInput, StyleSheet, TextInputProps} from "react-native";


interface CustomInputProps extends TextInputProps {
    hasError?: boolean;
}

export function Input({hasError,  ...rest }: CustomInputProps) {
    return <TextInput
        style={[styles.input, hasError && styles.inputError]}
        {...rest}/>
}

const styles = StyleSheet.create({
    input:{
        width:"100%",
        height:48,
        borderWidth:1,
        borderColor:"#DCDCDC",
        backgroundColor:"#E8F0FE",
        borderRadius:8,
        fontSize:16,
        paddingLeft:12,
        fontFamily:"Arial",
    },
    inputError:{
        borderColor:"red",
        borderWidth:1.5
    }
})