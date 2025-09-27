import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Share, Alert } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';
import * as SQLite from 'expo-sqlite';
import { useTheme } from '../ThemeContext';

export default function ListaScreen({ navigation }) {
    const [visitors, setVisitors] = useState([]);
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

                setDb(database);
                loadVisitors(database);
            } catch (error) {
                console.error('Erro ao inicializar banco:', error);
                Alert.alert('Erro', 'Falha ao inicializar banco de dados');
            }
        };

        initDatabase();
    }, []);

    // Carrega visitantes do banco
    const loadVisitors = async (database = db) => {
        if (!database) return;

        try {
            const result = await database.getAllAsync('SELECT * FROM visitors ORDER BY id DESC');
            setVisitors(result);
        } catch (error) {
            console.error('Erro ao carregar visitantes:', error);
        }
    };

    // Adiciona listener para recarregar dados quando retorna da tela de cadastro
    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            if (db) {
                loadVisitors();
            }
        });
        return unsubscribe;
    }, [navigation, db]);


    // Formatação aprimorada para compartilhamento
    const formatVisitor = (item, index) => {
        let msg = `👤 *${item.name}*\n`;
        msg += `🏙️ Cidade: *${item.city}*\n`;
        msg += `🙌 Evangélico: *${item.evangelical}*`;
        if (item.evangelical === 'Sim') {
            msg += `\n⛪ Igreja: *${item.churchName || 'Não informada'}*`;
            if (item.hasRole === 'Sim' && item.role) {
                msg += `\n👔 Cargo: *${item.role}*`;
            }
        }
        msg += `\n📅 Data: *${item.date}*`;
        return msg;
    };

    const shareAll = () => {
        if (!visitors.length) return;
        let msg = visitors.map((item, idx) => `${idx + 1}. ${formatVisitor(item, idx)}`).join('\n\n');
        msg = `*Lista de Visitantes*\n\n${msg}`;
        const url = `https://wa.me/?text=${encodeURIComponent(msg)}`;
        try {
            Share.share({ message: msg, url });
        } catch (e) {
            Alert.alert('Erro ao compartilhar');
        }
    };

    const editVisitor = (id) => {
        const visitor = visitors.find(v => v.id === id);
        if (visitor) {
            navigation.navigate('Cadastro', { editVisitor: visitor });
        }
    };

    const deleteVisitor = async (id) => {
        Alert.alert('Excluir', 'Tem certeza que deseja excluir este visitante?', [
            { text: 'Cancelar', style: 'cancel' },
            {
                text: 'Excluir', style: 'destructive', onPress: async () => {
                    try {
                        if (!db) return;

                        await db.runAsync('DELETE FROM visitors WHERE id = ?', [id]);
                        await loadVisitors();
                        Alert.alert('Sucesso', 'Visitante excluído com sucesso!');
                    } catch (error) {
                        console.error('Erro ao excluir visitante:', error);
                        Alert.alert('Erro', 'Falha ao excluir visitante');
                    }
                }
            }
        ]);
    };

    // Estilos dinâmicos para tema
    const themedStyles = {
        container: [styles.container, isDark && { backgroundColor: '#181A20' }],
        title: [styles.title, isDark && { color: '#FFD600' }],
        noData: [styles.noData, isDark && { color: '#aaa' }],
        card: [styles.card, isDark && { backgroundColor: '#23272F', borderColor: '#333' }],
        name: [styles.name, isDark && { color: '#FFD600' }],
        info: [styles.info, isDark && { color: '#eee' }],
        infoValue: [styles.infoValue, isDark && { color: '#FFD600' }],
        shareAllButton: [styles.shareAllButton, isDark && { backgroundColor: '#333' }],
        shareButtonText: [styles.shareButtonText, isDark && { color: '#FFD600' }],
    };

    const renderItem = ({ item, themedStyles: ts = themedStyles }) => (
        <View style={ts.card}>
            <View style={styles.cardHeader}>
                <FontAwesome5 name="user" size={22} color={isDark ? '#FFD600' : '#2a5298'} style={{ marginRight: 10 }} />
                <Text style={ts.name}>{item.name}</Text>
            </View>
            <View style={styles.cardRow}><FontAwesome5 name="city" size={16} color={isDark ? '#FFD600' : '#888'} style={styles.icon} /><Text style={ts.info}>Cidade: <Text style={ts.infoValue}>{item.city}</Text></Text></View>
            <View style={styles.cardRow}><FontAwesome5 name="user-friends" size={16} color={isDark ? '#FFD600' : '#888'} style={styles.icon} /><Text style={ts.info}>Evangélico: <Text style={ts.infoValue}>{item.evangelical}</Text></Text></View>
            {item.evangelical === 'Sim' && (
                <>
                    <View style={styles.cardRow}><FontAwesome5 name="church" size={16} color={isDark ? '#FFD600' : '#888'} style={styles.icon} /><Text style={ts.info}>Igreja: <Text style={ts.infoValue}>{item.churchName || 'Não informada'}</Text></Text></View>
                    {item.hasRole === 'Sim' && item.role ? (
                        <View style={styles.cardRow}>
                            <FontAwesome5 name="user-tie" size={16} color={isDark ? '#FFD600' : '#888'} style={styles.icon} />
                            <Text style={ts.info}>Cargo: <Text style={ts.infoValue}>{item.role}</Text></Text>
                        </View>
                    ) : null}
                </>
            )}
            <View style={styles.cardRow}><FontAwesome5 name="calendar-alt" size={16} color={isDark ? '#FFD600' : '#888'} style={styles.icon} /><Text style={ts.info}>Data: <Text style={ts.infoValue}>{item.date}</Text></Text></View>
            <View style={styles.cardActions}>
                <TouchableOpacity
                    style={[styles.actionButton, styles.editButton]}
                    activeOpacity={0.8}
                    onPress={() => editVisitor(item.id)}
                >
                    <FontAwesome5 name="edit" size={16} color="#fff" style={{ marginRight: 6 }} />
                    <Text style={styles.actionButtonText}>Editar</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.actionButton, styles.deleteButton]}
                    activeOpacity={0.8}
                    onPress={() => deleteVisitor(item.id)}
                >
                    <FontAwesome5 name="trash" size={16} color="#fff" style={{ marginRight: 6 }} />
                    <Text style={styles.actionButtonText}>Excluir</Text>
                </TouchableOpacity>
            </View>
        </View>
    );

    return (
        <View style={themedStyles.container}>
            <Text style={themedStyles.title}>Lista de Visitantes</Text>
            {visitors.length === 0 ? (
                <Text style={themedStyles.noData}>Nenhum visitante cadastrado.</Text>
            ) : (
                <>
                    <FlatList
                        data={visitors}
                        keyExtractor={item => item.id.toString()}
                        renderItem={(props) => renderItem({ ...props, themedStyles })}
                    />
                    <TouchableOpacity style={themedStyles.shareAllButton} onPress={shareAll}>
                        <FontAwesome5 name="whatsapp" size={18} color={isDark ? '#FFD600' : '#fff'} style={{ marginRight: 8 }} />
                        <Text style={themedStyles.shareButtonText}>Compartilhar Todos no WhatsApp</Text>
                    </TouchableOpacity>
                </>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    cardActions: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 18,
        gap: 8,
    },
    actionButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1976D2',
        borderRadius: 8,
        paddingVertical: 10,
        paddingHorizontal: 16,
        marginRight: 0,
        shadowColor: '#1976D2',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.12,
        shadowRadius: 4,
        elevation: 2,
        minWidth: 90,
    },
    editButton: {
        backgroundColor: '#1976D2', // blue
    },
    deleteButton: {
        backgroundColor: '#F44336', // red
    },
    actionButtonText: {
        color: '#fff',
        fontSize: 15,
        fontWeight: 'bold',
        letterSpacing: 0.5,
    },
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: '#f5f7fa',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center',
        color: '#2a5298',
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 20,
        marginBottom: 18,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.10,
        shadowRadius: 8,
        elevation: 3,
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    cardRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 4,
    },
    icon: {
        marginRight: 6,
    },
    name: {
        fontWeight: 'bold',
        fontSize: 19,
        color: '#2a5298',
    },
    info: {
        fontSize: 15,
        color: '#444',
    },
    infoValue: {
        fontWeight: '600',
        color: '#1e3c72',
    },
    shareButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#25D366',
        borderRadius: 8,
        paddingVertical: 10,
        marginTop: 14,
        shadowColor: '#25D366',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 4,
        elevation: 2,
    },
    shareButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
        letterSpacing: 0.5,
    },
    noData: {
        textAlign: 'center',
        marginTop: 30,
        color: '#888',
        fontSize: 16,
    },
    shareAllButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#25D366',
        borderRadius: 8,
        paddingVertical: 14,
        marginTop: 18,
        marginBottom: 18,
        shadowColor: '#25D366',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 4,
        elevation: 2,
    },
});