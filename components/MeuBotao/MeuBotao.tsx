import React from "react";
import { Pressable, Text, StyleSheet } from "react-native";


const MeuBotao = () => {
    return (
        <Pressable style={estilo.button}>
            <Text style={estilo.text}>Entrar</Text>
        </Pressable>

        
    )
};

const estilo = StyleSheet.create({
    button: {
        width: 270,
        height: 60,
        backgroundColor: 'rgb(30, 201, 227)',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 10,
    },
    
    text: {
        fontSize: 30,
        color: 'white'
    }
})

export default MeuBotao;