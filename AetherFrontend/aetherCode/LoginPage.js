import React, { useContext, useState } from 'react';
import { View, Text, TextInput, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { ThemeContext } from './ThemeContext';

const LoginPage = ({ navigation }) => {
  const { theme } = useContext(ThemeContext);
  const isDarkTheme = theme === 'dark';

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    try {
      const response = await fetch('http://127.0.0.1:8000/login/', {  // Ensure URL matches Django
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: username,   // Matches Django's expected field
          password: password // Matches Django's expected field
        }),
      });
  
      const data = await response.json();
  
      if (response.ok) {
        navigation.replace('Main');
      } else {
        alert(data.error || 'Login Failed');  // Show server error message if available
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Something went wrong');
    }
  };
  
  
  const handleGuest = () => {
    navigation.replace('GuestLogin');
  };

  return (
    <View style={[styles.container, isDarkTheme ? styles.darkContainer : styles.lightContainer]}>
      <Image source={require('./images/LoginPage.jpg')} style={styles.headerImg} />
      <View style={styles.lineContainer}>
        <TouchableOpacity style={styles.backbutton} onPress={() => navigation.goBack()}>
          <Text style={{ color: '#FFFFFF', fontSize: 20 }}>&lt;</Text>
        </TouchableOpacity>
        <Text style={[styles.heading, !isDarkTheme && styles.lightText]}>Login</Text>
      </View>
      <View style={styles.formContainer}>
        <TextInput
          style={[styles.input, !isDarkTheme && styles.lightInput]}
          placeholder="Email"
          autoCapitalize="none"
          placeholderTextColor={isDarkTheme ? "#fff" : "#000"}
          value={username}
          onChangeText={setUsername}
        />
        <TextInput
          style={[styles.input, !isDarkTheme && styles.lightInput]}
          placeholder="Password"
          placeholderTextColor={isDarkTheme ? "#fff" : "#000"}
          secureTextEntry
          value={password}
          autoCapitalize="none"
          onChangeText={setPassword}
        />
      </View>
      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>
      <View style={styles.lineContainer}>
        <View style={[styles.line, { right: '0%' }, !isDarkTheme && styles.lightLine]} />
        <Text style={[styles.signUpText, !isDarkTheme && styles.lightText]}>Or Sign Up Here</Text>
        <View style={[styles.line, { left: '0%' }, !isDarkTheme && styles.lightLine]} />
      </View>
      <TouchableOpacity style={[styles.button, { marginTop: '0%' }]} onPress={handleGuest}>
        <Text style={styles.buttonText}>Guest Login</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: '5%',
  },
  darkContainer: {
    backgroundColor: '#212121',
  },
  lightContainer: {
    backgroundColor: '#FFFFFF',
  },
  headerImg: {
    width: '100%',
    height: '35%',
  },
  heading: {
    fontSize: 25,
    color: '#ffffff',
    margin: '5%',
  },
  lightText: {
    color: '#000000',
  },
  lineContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  backbutton: {
    width: '10%',
    height: '30%',
    borderRadius: 20,
    backgroundColor: '#404040',
    justifyContent: 'center',
    alignItems: 'center',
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
  line: {
    height: 2,
    width: '20%',
    backgroundColor: '#ffffff',
    margin: '10%',
  },
  lightLine: {
    backgroundColor: '#000000',
  },
  signUpText: {
    color: '#ffffff',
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

export default LoginPage;
