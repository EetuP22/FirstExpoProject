import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Button, StyleSheet, View, Alert, TextInput } from 'react-native';

export default function App() {
  const [firstName, setFirstName] = useState("");

  const handlePress = () => {
    Alert.alert("Hello", "Hello " + firstName);
    setFirstName("");
  }

  return (
    <View style={styles.container}>
      <TextInput
        placeholder='Enter your name'
        onChangeText={text => setFirstName(text)}
        value={firstName}
        style={{ width: 200, borderColor: 'gray', borderWidth: 1, marginBottom: 10, padding: 5 }}
      />
      <Button title='Press me' onPress={handlePress} />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
