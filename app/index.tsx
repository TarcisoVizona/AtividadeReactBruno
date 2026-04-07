import { View, StyleSheet } from "react-native";
import MeuCabecalho from "@/components/MeuCabecalho/MeuCabecalho";
import MeuCampoTexto from "@/components/MeuCampoTexto/MeuCampoTexto";
import MeuBotao from "@/components/MeuBotao/MeuBotao";

function App() {
  return (
    <>
      <View style={styleView.viewContainer}>
        <View>
          <MeuCabecalho uri="https://img.icons8.com/ios11/600/FFFFFF/react.png" />
        </View>
        <View style={styleView.viewInputs}>
          <MeuCampoTexto title="Email" placeholder="Digite seu email"/>
          <MeuCampoTexto title="Senha" placeholder="Digite sua senha"/>
        </View>
        <View style={styleView.viewBtn}>
          <MeuBotao text='Entrar'></MeuBotao>
        </View>
      </View>
    </>
  );
}

const styleView = StyleSheet.create({
  viewContainer: {
    flex: 1,
    backgroundColor: "rgb(99, 113, 133)",
  },

  viewInputs: {
    flex: 1,
    gap: 50,
    justifyContent: 'center',
    alignItems: 'center'
  },

  viewBtn: {
    height: 200,
    justifyContent: 'flex-start',
    alignItems: 'center',
  }
});

export default App;
