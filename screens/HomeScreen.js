import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function HomeScreen({ navigation }) {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Bem-vindo ao Sistema de Cadastro de Visitantes</Text>
            <Text style={styles.verseTitle}>Salmos 122:1</Text>
            <Text style={styles.verse}>Alegrei-me quando me disseram:{'\n'}Vamos à Casa do Senhor!</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
    title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
    verseTitle: { fontSize: 18, fontWeight: '600', marginTop: 10 },
    verse: { fontSize: 16, fontStyle: 'italic', marginBottom: 30, textAlign: 'center' },
    // buttonGroup removido
});