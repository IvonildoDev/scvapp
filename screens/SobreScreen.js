import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import { useTheme } from '../ThemeContext';

export default function SobreScreen() {
    const { isDark } = useTheme();
    return (
        <View style={[{ flex: 1 }, isDark && { backgroundColor: '#181A20' }]}>
            <ScrollView contentContainerStyle={styles.container}>
                <Image source={require('../assets/logo.png')} style={styles.logo} resizeMode="contain" />
                <Text style={[styles.title, isDark && { color: '#FFD600' }]}>Sobre o SCV</Text>
                <Text style={[styles.text, isDark && { color: '#eee' }]}>Sistema de Cadastro de Visitantes para igrejas.</Text>
                <Text style={[styles.text, isDark && { color: '#eee' }]}>Desenvolvido por Ivonildo Lima.</Text>
                <Text style={[styles.sectionTitle, isDark && { color: '#FFD600' }]}>Como Usar o App:</Text>
                <Text style={[styles.text, isDark && { color: '#eee' }]}>1. Acesse a aba "Cadastrar" para registrar um novo visitante, preenchendo todos os campos obrigatórios.{"\n"}2. Os visitantes cadastrados aparecem na aba "Visitantes". Toque em um visitante para editar ou excluir.{"\n"}3. Use o botão de compartilhamento para enviar a lista de visitantes pelo WhatsApp.{"\n"}4. A aba "Estatísticas" mostra gráficos e dados sobre os visitantes cadastrados.{"\n"}5. Você pode alternar entre o modo claro e escuro pelo botão no topo da tela inicial.{"\n"}</Text>
                <Text style={[styles.sectionTitle, isDark && { color: '#FFD600' }]}>Funcionalidades:</Text>
                <Text style={[styles.text, isDark && { color: '#eee' }]}>- Cadastro rápido de visitantes{"\n"}- Edição e exclusão de registros{"\n"}- Compartilhamento via WhatsApp{"\n"}- Estatísticas em gráficos{"\n"}- Suporte a tema claro e escuro{"\n"}</Text>
                <Text style={[styles.sectionTitle, isDark && { color: '#FFD600' }]}>Contato e Suporte:</Text>
                <Text style={[styles.text, isDark && { color: '#eee' }]}>Dúvidas ou sugestões? Entre em contato pelo e-mail: ivonildolima@gmail.com</Text>
            </ScrollView>
            <Text style={[styles.footer, isDark && { color: '#FFD600' }]}>Desenvolvido por Ivonildo Lima</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
    logo: { width: 140, height: 140, marginBottom: 18, marginTop: 10 },
    title: { fontSize: 24, fontWeight: 'bold', marginBottom: 16, textAlign: 'center' },
    sectionTitle: { fontSize: 18, fontWeight: 'bold', marginTop: 18, marginBottom: 6, textAlign: 'left', alignSelf: 'flex-start' },
    text: { fontSize: 16, marginBottom: 10, textAlign: 'left', alignSelf: 'flex-start' },
    footer: {
        fontSize: 15,
        textAlign: 'center',
        marginBottom: 12,
        marginTop: 8,
        alignSelf: 'center',
        opacity: 0.8,
    },
});