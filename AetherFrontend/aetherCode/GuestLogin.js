import React, { useContext, useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { ThemeContext } from './ThemeContext';

const GuestLogin = ({ navigation }) => {
  const { theme } = useContext(ThemeContext);
  const isDarkTheme = theme === 'dark';

const [form, setForm] = useState({ first_name: '', last_name: '', access_code: '', house_id: ''});

  const handleChange = (field, value) => {
    setForm({ ...form, [field]: value });
  };

  const handleGuestLogin = async () => {
    if (!form.house_id || !form.access_code) {
      Alert.alert('Error', 'Please enter both House ID and Access Code.');
      return;
    }

    try {
      const response = await fetch('http://127.0.0.1:8000/guest_login/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          house_id: form.house_id,
          code: form.access_code,
          first_name: form.first_name,
          last_name: form.last_name,
        })        
      });

      const data = await response.json();

      if (response.ok) {
        navigation.replace('Main');  
      } else {
        Alert.alert('Login Failed', data.error || 'Invalid credentials.');
      }
    } catch (error) {
      Alert.alert('Error', 'Something went wrong. Please try again.');
      console.error('Guest login error:', error);
    }
  };

  return (
    <View style={[styles.container, isDarkTheme ? styles.darkContainer : styles.lightContainer]}>
      <View style={styles.lineContainer}>
        <TouchableOpacity style={styles.backbutton} onPress={() => navigation.goBack()}>
          <Text style={{ color: '#FFFFFF', fontSize: 20 }}>&lt;</Text>
        </TouchableOpacity>
        <Text style={[styles.heading, !isDarkTheme && styles.lightText]}>Guest Login</Text>
      </View>

      <View style={styles.formContainer}>
        <TextInput
          style={[styles.input, !isDarkTheme && styles.lightInput]}
          placeholder="House ID"
          placeholderTextColor={isDarkTheme ? "#fff" : "#000"}
          value={form.house_id}
          onChangeText={(text) => handleChange('house_id', text)}
        />
        <TextInput
          style={[styles.input, !isDarkTheme && styles.lightInput]}
          placeholder="Access Code"
          placeholderTextColor={isDarkTheme ? "#fff" : "#000"}
          value={form.access_code}
          onChangeText={(text) => handleChange('access_code', text)}
          secureTextEntry
        />
        
        <TextInput
          style={[styles.input, !isDarkTheme && styles.lightInput]}
          placeholder="First Name"
          placeholderTextColor={isDarkTheme ? "#fff" : "#000"}
          value={form.first_name}
          onChangeText={(text) => handleChange('first_name', text)}
        />
        <TextInput
          style={[styles.input, !isDarkTheme && styles.lightInput]}
          placeholder="Last Name"
          placeholderTextColor={isDarkTheme ? "#fff" : "#000"}
          value={form.last_name}
          onChangeText={(text) => handleChange('last_name', text)}
        />
        <TouchableOpacity style={styles.button} onPress={handleGuestLogin}>
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  darkContainer: { backgroundColor: '#212121' },
  lightContainer: { backgroundColor: '#FFFFFF' },
  heading: {
    fontSize: 25,
    color: '#ffffff',
    margin: '5%',
    right: '4%',
  },
  lightText: { color: '#000000' },
  lineContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    marginTop: '60%',
  },
  backbutton: {
    width: '10%',
    height: '35%',
    borderRadius: 20,
    backgroundColor: '#404040',
    justifyContent: 'center',
    alignItems: 'center',
    right: '15%',
  },
  formContainer: {
    width: '100%',
    alignItems: 'center',
  },
  input: {
    width: '80%',
    padding: '4%',
    marginVertical: '2%',
    backgroundColor: '#404040',
    borderRadius: 25,
    color: '#fff',
    fontSize: 16,
  },
  lightInput: {
    backgroundColor: '#DDDDDD',
    color: '#000',
  },
  button: {
    width: '80%',
    padding: '3%',
    backgroundColor: '#708C69',
    borderRadius: 25,
    alignItems: 'center',
    marginTop: '5%',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
  },
});

export default GuestLogin;
