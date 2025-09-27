import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, StyleSheet, Alert, TouchableOpacity, Pressable } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';
import * as SQLite from 'expo-sqlite';
import { KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useTheme } from '../ThemeContext';

export default function CadastroScreen({ navigation, route }) {
    const editVisitor = route?.params?.editVisitor;
    const [name, setName] = useState(editVisitor ? editVisitor.name : '');
    const [city, setCity] = useState(editVisitor ? editVisitor.city : '');
    const [evangelical, setEvangelical] = useState(editVisitor ? editVisitor.evangelical : '');
    const [churchName, setChurchName] = useState(editVisitor ? editVisitor.churchName : '');
    const [hasRole, setHasRole] = useState(editVisitor && editVisitor.hasRole ? editVisitor.hasRole : '');
    const [role, setRole] = useState(editVisitor && editVisitor.role ? editVisitor.role : '');
    const [db, setDb] = useState(null);
    const { isDark } = useTheme();

    // Inicializa o banco de dados
    useEffect(() => {
        const initDatabase = async () => {
            try {
                const database = await SQLite.openDatabaseAsync('visitors.db');

                // Criar tabela se não existir
                await database.execAsync(`
                    CREATE TABLE IF NOT EXISTS visitors (
                        id INTEGER PRIMARY KEY AUTOINCREMENT,
                        name TEXT NOT NULL,
                        city TEXT NOT NULL,
                        evangelical TEXT NOT NULL,
                        churchName TEXT,
                        date TEXT NOT NULL
                    );
                `);
                // Removido ALTER TABLE para evitar erro de inicialização

                setDb(database);
            } catch (error) {
                console.error('Erro ao inicializar banco:', error);
                Alert.alert('Erro', 'Falha ao inicializar banco de dados');
            }
        };

        initDatabase();
    }, []);

    const handleSubmit = async () => {
        if (!name || !city || !evangelical) {
            Alert.alert('Preencha todos os campos obrigatórios!');
            return;
        }

        if (!db) {
            Alert.alert('Erro', 'Banco de dados não inicializado');
            return;
        }

        const currentDate = new Date();
        const formattedDate = `${currentDate.getDate().toString().padStart(2, '0')}/${(currentDate.getMonth() + 1).toString().padStart(2, '0')}/${currentDate.getFullYear()}`;
        const finalChurchName = evangelical === 'Sim' ? churchName : '';
        const finalHasRole = evangelical === 'Sim' ? hasRole : '';
        const finalRole = evangelical === 'Sim' && hasRole === 'Sim' ? role : '';

        try {
            if (editVisitor) {
                // Atualizar visitante existente
                await db.runAsync(
                    'UPDATE visitors SET name = ?, city = ?, evangelical = ?, churchName = ?, hasRole = ?, role = ?, date = ? WHERE id = ?',
                    [name, city, evangelical, finalChurchName, finalHasRole, finalRole, formattedDate, editVisitor.id]
                );
                Alert.alert('Sucesso', 'Visitante editado com sucesso!');
            } else {
                // Inserir novo visitante
                await db.runAsync(
                    'INSERT INTO visitors (name, city, evangelical, churchName, hasRole, role, date) VALUES (?, ?, ?, ?, ?, ?, ?)',
                    [name, city, evangelical, finalChurchName, finalHasRole, finalRole, formattedDate]
                );
                Alert.alert('Sucesso', 'Visitante cadastrado com sucesso!');
            }

            setName('');
            setCity('');
            setEvangelical('');
            setChurchName('');
            setHasRole('');
            setRole('');
            navigation.goBack();
        } catch (error) {
            console.error('Erro ao salvar visitante:', error);
            Alert.alert('Erro', 'Falha ao salvar visitante no banco de dados');
        }
    };

    return (
        <KeyboardAvoidingView
            style={{ flex: 1, backgroundColor: isDark ? '#181A20' : '#fff' }}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 80 : 0}
        >
            <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'flex-start', alignItems: 'center', paddingTop: 32 }} keyboardShouldPersistTaps="handled">
                <View style={[styles.container, isDark && { backgroundColor: '#181A20' }]}>
                    <View style={[styles.card, isDark && { backgroundColor: '#23272F', borderColor: '#333' }]}>
                        <Text style={[styles.title, isDark && { color: '#FFD600' }]}>Cadastro de Visitantes</Text>
                        <View style={styles.inputGroup}>
                            <FontAwesome5 name="user" size={18} color="#2a5298" style={styles.inputIcon} />
                            <TextInput
                                style={styles.input}
                                placeholder="Nome"
                                value={name}
                                onChangeText={setName}
                                placeholderTextColor="#aaa"
                            />
                        </View>
                        <View style={styles.inputGroup}>
                            <FontAwesome5 name="city" size={18} color="#2a5298" style={styles.inputIcon} />
                            <TextInput
                                style={styles.input}
                                placeholder="Cidade"
                                value={city}
                                onChangeText={setCity}
                                placeholderTextColor="#aaa"
                            />
                        </View>
                        <Text style={styles.label}>É evangélico?</Text>
                        <View style={styles.radioGroup}>
                            <Pressable
                                style={[styles.radioOption, evangelical === 'Sim' && styles.radioOptionSelected]}
                                onPress={() => setEvangelical('Sim')}
                            >
                                <FontAwesome5 name={evangelical === 'Sim' ? 'dot-circle' : 'circle'} size={20} color={evangelical === 'Sim' ? '#2a5298' : '#aaa'} />
                                <Text style={[styles.radioText, evangelical === 'Sim' && styles.radioTextSelected]}>Sim</Text>
                            </Pressable>
                            <Pressable
                                style={[styles.radioOption, evangelical === 'Não' && styles.radioOptionSelected]}
                                onPress={() => setEvangelical('Não')}
                            >
                                <FontAwesome5 name={evangelical === 'Não' ? 'dot-circle' : 'circle'} size={20} color={evangelical === 'Não' ? '#2a5298' : '#aaa'} />
                                <Text style={[styles.radioText, evangelical === 'Não' && styles.radioTextSelected]}>Não</Text>
                            </Pressable>
                        </View>
                        {evangelical === 'Sim' && (
                            <>
                                <View style={styles.inputGroup}>
                                    <FontAwesome5 name="church" size={18} color="#2a5298" style={styles.inputIcon} />
                                    <TextInput
                                        style={styles.input}
                                        placeholder="Nome da Igreja"
                                        value={churchName}
                                        onChangeText={setChurchName}
                                        placeholderTextColor="#aaa"
                                    />
                                </View>
                                <Text style={styles.label}>Possui cargo?</Text>
                                <View style={styles.radioGroup}>
                                    <Pressable
                                        style={[styles.radioOption, hasRole === 'Sim' && styles.radioOptionSelected]}
                                        onPress={() => setHasRole('Sim')}
                                    >
                                        <FontAwesome5 name={hasRole === 'Sim' ? 'dot-circle' : 'circle'} size={20} color={hasRole === 'Sim' ? '#2a5298' : '#aaa'} />
                                        <Text style={[styles.radioText, hasRole === 'Sim' && styles.radioTextSelected]}>Sim</Text>
                                    </Pressable>
                                    <Pressable
                                        style={[styles.radioOption, hasRole === 'Não' && styles.radioOptionSelected]}
                                        onPress={() => setHasRole('Não')}
                                    >
                                        <FontAwesome5 name={hasRole === 'Não' ? 'dot-circle' : 'circle'} size={20} color={hasRole === 'Não' ? '#2a5298' : '#aaa'} />
                                        <Text style={[styles.radioText, hasRole === 'Não' && styles.radioTextSelected]}>Não</Text>
                                    </Pressable>
                                </View>
                                {hasRole === 'Sim' && (
                                    <View style={styles.inputGroup}>
                                        <FontAwesome5 name="user-tie" size={18} color="#2a5298" style={styles.inputIcon} />
                                        <TextInput
                                            style={styles.input}
                                            placeholder="Qual o cargo?"
                                            value={role}
                                            onChangeText={setRole}
                                            placeholderTextColor="#aaa"
                                        />
                                    </View>
                                )}
                            </>
                        )}
                        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
                            <FontAwesome5 name="save" size={18} color="#fff" style={{ marginRight: 8 }} />
                            <Text style={styles.buttonText}>Cadastrar</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'flex-start',
        alignItems: 'center',
        backgroundColor: '#f5f7fa',
        padding: 16,
        paddingTop: 0,
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 24,
        width: '100%',
        maxWidth: 400,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.12,
        shadowRadius: 8,
        elevation: 4,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#2a5298',
        marginBottom: 24,
        textAlign: 'center',
    },
    inputGroup: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f0f4fa',
        borderRadius: 10,
        marginBottom: 16,
        paddingHorizontal: 10,
        borderWidth: 1,
        borderColor: '#e0e6ed',
    },
    inputIcon: {
        marginRight: 8,
    },
    input: {
        flex: 1,
        height: 48,
        fontSize: 16,
        color: '#222',
        backgroundColor: 'transparent',
    },
    label: {
        fontWeight: '600',
        marginBottom: 8,
        color: '#2a5298',
        fontSize: 16,
    },
    radioGroup: {
        flexDirection: 'row',
        marginBottom: 18,
        justifyContent: 'center',
        gap: 16,
    },
    radioOption: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f0f4fa',
        borderRadius: 8,
        paddingVertical: 8,
        paddingHorizontal: 16,
        marginHorizontal: 4,
        borderWidth: 1,
        borderColor: '#e0e6ed',
    },
    radioOptionSelected: {
        backgroundColor: '#e3eafc',
        borderColor: '#2a5298',
    },
    radioText: {
        marginLeft: 8,
        fontSize: 16,
        color: '#333',
    },
    radioTextSelected: {
        color: '#2a5298',
        fontWeight: 'bold',
    },
    button: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'linear-gradient(90deg, #2a5298 0%, #1e3c72 100%)',
        backgroundColor: '#2a5298',
        borderRadius: 10,
        paddingVertical: 14,
        marginTop: 18,
        shadowColor: '#2a5298',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 6,
        elevation: 2,
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
        letterSpacing: 1,
    },
});