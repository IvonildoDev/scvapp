import React from 'react';
import { View, Text, StyleSheet, Linking, Button } from 'react-native';

export default function ContatoScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Contato</Text>
            <Text style={styles.text}>Dúvidas, sugestões ou suporte:</Text>
            <Text style={styles.text}>Email: ivonildolima@gmail.com</Text>
            <Button title="Enviar Email" onPress={() => Linking.openURL('mailto:ivonildolima@gmail.com')} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
    title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
    text: { fontSize: 16, marginBottom: 10, textAlign: 'center' },
});