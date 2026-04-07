import React from "react";
import { Image, StyleSheet, View } from "react-native";

type ImgProp = {
  uri: string;
};

const MeuCabecalho = ({ uri }: ImgProp) => {
  return (
    <View style={estilo.view}>
      <Image style={estilo.imagem} source={{ uri }} />
    </View>
  );
};

const estilo = StyleSheet.create({
  imagem: {
    width: 70,
    height: 70,
  },

  view: {
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgb(40, 52, 71)'
  }
});

export default MeuCabecalho;
