import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function SobreScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Sobre o SCV</Text>
            <Text style={styles.text}>Sistema de Cadastro de Visitantes para igrejas, desenvolvido por Ivonildo Lima.</Text>
            <Text style={styles.text}>Versão mobile adaptada do sistema web.</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
    title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
    text: { fontSize: 16, marginBottom: 10, textAlign: 'center' },
});