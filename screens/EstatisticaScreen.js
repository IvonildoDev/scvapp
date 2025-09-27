import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import * as SQLite from 'expo-sqlite';
import { PieChart } from 'react-native-chart-kit';
import { Dimensions } from 'react-native';
import { useTheme } from '../ThemeContext';

const screenWidth = Dimensions.get('window').width;

export default function EstatisticaScreen() {
    const [evangelicos, setEvangelicos] = useState(0);
    const [naoEvangelicos, setNaoEvangelicos] = useState(0);
    const [igrejas, setIgrejas] = useState([]);
    const [cargos, setCargos] = useState([]);
    const [db, setDb] = useState(null);
    const { isDark } = useTheme();

    useEffect(() => {
        const initDatabase = async () => {
            try {
                const database = await SQLite.openDatabaseAsync('visitors.db');
                setDb(database);
                fetchData(database);
            } catch (error) {
                console.error('Erro ao inicializar banco:', error);
            }
        };

        initDatabase();
    }, []);

    const fetchData = async (database = db) => {
        if (!database) return;

        try {
            const visitors = await database.getAllAsync('SELECT * FROM visitors');
            let evg = 0, naoEvg = 0;
            const churchMap = {};
            const cargoMap = {};

            visitors.forEach(v => {
                if (v.evangelical === 'Sim') {
                    evg++;
                    if (v.churchName) {
                        churchMap[v.churchName] = (churchMap[v.churchName] || 0) + 1;
                    }
                    if (v.hasRole === 'Sim' && v.role) {
                        cargoMap[v.role] = (cargoMap[v.role] || 0) + 1;
                    }
                } else {
                    naoEvg++;
                }
            });

            setEvangelicos(evg);
            setNaoEvangelicos(naoEvg);
            setIgrejas(Object.entries(churchMap).map(([name, count]) => ({ name, count })));
            setCargos(Object.entries(cargoMap).map(([name, count]) => ({ name, count })));
        } catch (error) {
            console.error('Erro ao buscar dados:', error);
        }
    };

    const pieData = [
        { name: 'Evangélicos', count: evangelicos, color: '#2a5298', legendFontColor: '#333', legendFontSize: 15 },
        { name: 'Não Evangélicos', count: naoEvangelicos, color: '#ff4b4b', legendFontColor: '#333', legendFontSize: 15 },
    ].filter(d => d.count > 0);


    const churchPieData = igrejas.map((ig, i) => ({
        name: ig.name,
        count: ig.count,
        color: `hsl(${i * 60}, 70%, 50%)`,
        legendFontColor: '#333',
        legendFontSize: 13,
    }));

    const cargosPieData = cargos.map((cg, i) => ({
        name: cg.name,
        count: cg.count,
        color: `hsl(${i * 60 + 180}, 70%, 60%)`,
        legendFontColor: '#333',
        legendFontSize: 13,
    }));

    return (
        <ScrollView style={[styles.container, isDark && { backgroundColor: '#181A20' }]}>
            <Text style={[styles.title, isDark && { color: '#FFD600' }]}>Estatísticas de Visitantes</Text>
            <Text style={[styles.subtitle, isDark && { color: '#FFD600' }]}>Total de visitantes: {evangelicos + naoEvangelicos}</Text>
            <Text style={[styles.subtitle, isDark && { color: '#FFD600' }]}>Evangélicos: {evangelicos}</Text>
            <Text style={[styles.subtitle, isDark && { color: '#FFD600' }]}>Não Evangélicos: {naoEvangelicos}</Text>
            {pieData.length > 0 && (
                <PieChart
                    data={pieData.map(d => ({
                        name: d.name,
                        population: d.count,
                        color: d.color,
                        legendFontColor: d.legendFontColor,
                        legendFontSize: d.legendFontSize,
                    }))}
                    width={screenWidth - 32}
                    height={180}
                    chartConfig={{
                        color: (opacity = 1) => `rgba(42, 82, 152, ${opacity})`,
                    }}
                    accessor="population"
                    backgroundColor="transparent"
                    paddingLeft="15"
                    absolute
                />
            )}
            <Text style={[styles.sectionTitle, isDark && { color: '#FFD600' }]}>Igrejas dos Evangélicos</Text>
            {churchPieData.length > 0 ? (
                <PieChart
                    data={churchPieData.map(d => ({
                        name: d.name,
                        population: d.count,
                        color: d.color,
                        legendFontColor: d.legendFontColor,
                        legendFontSize: d.legendFontSize,
                    }))}
                    width={screenWidth - 32}
                    height={180}
                    chartConfig={{
                        color: (opacity = 1) => `rgba(42, 82, 152, ${opacity})`,
                    }}
                    accessor="population"
                    backgroundColor="transparent"
                    paddingLeft="15"
                    absolute
                />
            ) : (
                <Text style={[styles.noData, isDark && { color: '#ccc' }]}>Nenhuma igreja cadastrada.</Text>
            )}

            <Text style={[styles.sectionTitle, isDark && { color: '#FFD600' }]}>Cargos dos Evangélicos</Text>
            {cargosPieData.length > 0 ? (
                <PieChart
                    data={cargosPieData.map(d => ({
                        name: d.name,
                        population: d.count,
                        color: d.color,
                        legendFontColor: d.legendFontColor,
                        legendFontSize: d.legendFontSize,
                    }))}
                    width={screenWidth - 32}
                    height={180}
                    chartConfig={{
                        color: (opacity = 1) => `rgba(42, 82, 152, ${opacity})`,
                    }}
                    accessor="population"
                    backgroundColor="transparent"
                    paddingLeft="15"
                    absolute
                />
            ) : (
                <Text style={[styles.noData, isDark && { color: '#ccc' }]}>Nenhum cargo cadastrado.</Text>
            )}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 16, backgroundColor: '#fff' },
    title: { fontSize: 22, fontWeight: 'bold', marginBottom: 10, textAlign: 'center' },
    subtitle: { fontSize: 16, marginBottom: 4, textAlign: 'center' },
    sectionTitle: { fontSize: 18, fontWeight: '600', marginTop: 20, marginBottom: 8, textAlign: 'center' },
    noData: { textAlign: 'center', color: '#888', marginTop: 10 },
});
