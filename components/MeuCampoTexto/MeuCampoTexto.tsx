import React from "react";
import { View, TextInput, Text, StyleSheet } from "react-native";

type inputProp = {
    title: string,
    placeholder: string
};

const MeuCampoTexto = ({title, placeholder}: inputProp) => {
    return (
        <View>
            <Text style={estilo.text}>{title}</Text>
            <TextInput style={estilo.input} placeholder={placeholder} placeholderTextColor="rgb(140, 136, 102)"/>
        </View>
    )
}

const estilo = StyleSheet.create({
    input: {
        width: 300,
        height: 60,
        borderRadius: 10,
        backgroundColor: 'rgb(38, 59, 89)',
        padding: 15,
        fontSize: 20,
        color: 'white'
    },

    text: {
        fontSize: 30,
        color: 'white'
    }
})

export default MeuCampoTexto;