import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';
import { useTheme } from '../ThemeContext';

export default function HomeScreen({ navigation }) {
    const { isDark, setIsDark } = useTheme();
    return (
        <View style={[styles.container, isDark && { backgroundColor: '#181A20' }]}>
            <TouchableOpacity
                onPress={() => setIsDark((prev) => !prev)}
                style={{ position: 'absolute', top: 30, right: 30, zIndex: 10 }}
            >
                <FontAwesome5
                    name={isDark ? 'sun' : 'moon'}
                    size={28}
                    color={isDark ? '#FFD600' : '#222'}
                />
            </TouchableOpacity>
            <Text style={[styles.title, isDark && { color: '#FFD600' }]}>Bem-vindo ao Sistema de Cadastro de Visitantes</Text>
            <Text style={[styles.verseTitle, isDark && { color: '#FFD600' }]}>Salmos 122:1</Text>
            <Text style={[styles.verse, isDark && { color: '#eee' }]}>Alegrei-me quando me disseram:{'\n'}Vamos à Casa do Senhor!</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
    title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
    verseTitle: { fontSize: 18, fontWeight: '600', marginTop: 10 },
    verse: { fontSize: 16, fontStyle: 'italic', marginBottom: 30, textAlign: 'center' },
});