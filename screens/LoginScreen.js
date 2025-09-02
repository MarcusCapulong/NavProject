import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function LoginScreen({ navigation }) {
const [username, setUsername] = useState('');
const [password, setPassword] = useState('');

const onLogin = () => {
if (!username || !password) {
alert('Please enter username and password.');
return;
}
navigation.navigate('Home', { username });
};

return (
<View style={styles.container}>
<Text style={styles.header}>Login</Text>

<TextInput
style={styles.input}
placeholder="Username"
value={username}
onChangeText={setUsername}
/>

<TextInput
style={styles.input}
placeholder="Password"
secureTextEntry
value={password}
onChangeText={setPassword}
/>

<Button title="Login" onPress={onLogin} />
</View>
);
}

const styles = StyleSheet.create({
container: { flex: 1, justifyContent: 'center', padding: 16 },
header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10, marginBottom: 12 },
});
