import React, { useContext } from 'react';
import { View, Text, StyleSheet, ImageBackground, Image, TouchableOpacity } from 'react-native';
import { ThemeContext } from './ThemeContext';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const LoginScreen = ({ navigation }) => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const isDarkTheme = theme === 'dark';

  const handleLogin = () => {
    navigation.replace('Main');
  };

  const navigateToLoginPage = () => {
    navigation.navigate('LoginPage');
  };

  const navigateToMemberPage = () => {
    navigation.navigate('Member');
  };

  return (
    <ImageBackground source={require('./images/Login-bg.jpg')} style={styles.background}>
      <View style={[styles.container, isDarkTheme ? styles.darkContainer : styles.lightContainer]}>
        <Image source={require('./images/aetherLogo.png')} style={[styles.logo, !isDarkTheme && styles.transparentBackground]} />
        <TouchableOpacity style={styles.button} onPress={navigateToLoginPage}>
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>
        <View style={styles.lineContainer}>
          <View style={[styles.line, { right: '0%' }, !isDarkTheme && styles.lightLine]} />
          <Text style={[styles.signUpText, !isDarkTheme && styles.lightText]}>Or Sign Up Here</Text>
          <View style={[styles.line, { left: '0%' }, !isDarkTheme && styles.lightLine]} />
        </View>
        <TouchableOpacity style={styles.button} onPress={navigateToMemberPage}>
          <Text style={styles.buttonText}>Become A Member</Text>
        </TouchableOpacity>
      </View>
      <View style={[styles.themeContainer, isDarkTheme ? styles.darkContainer : styles.lightContainer]}>
        <TouchableOpacity style={[styles.circleButton, !isDarkTheme && styles.selectedButton]} onPress={toggleTheme}>
          <MaterialCommunityIcons name="white-balance-sunny" size={35} color={!isDarkTheme ? "#FFFFFF" : "#FFFFFF"} />
        </TouchableOpacity>
        <TouchableOpacity style={[styles.circleButton, isDarkTheme && styles.selectedButton]} onPress={toggleTheme}>
          <MaterialCommunityIcons name="moon-waning-crescent" size={35} color={isDarkTheme ? "#FFFFFF" : "#FFFFFF"} />
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    resizeMode: 'cover',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    marginHorizontal: 20,
    justifyContent: 'center',
    alignItems: 'center',
    width: '90%',
    height: '55%',
    borderRadius: 20,
  },
  darkContainer: {
    backgroundColor: 'rgba(21, 21, 21, 0.8)',
  },
  lightContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
  },
  logo: {
    width: '65%',
    height: '40%',
    marginBottom: '10%',
  },
  transparentBackground: {
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    borderRadius: 20,
    padding: 10,
  },
  input: {
    width: '80%',
    padding: 10,
    marginVertical: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    borderRadius: 5,
    color: '#000',
  },
  button: {
    width: '80%',
    padding: 10,
    backgroundColor: '#708C69',
    borderRadius: 25,
    alignItems: 'center',
    marginVertical: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
  },
  lineContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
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
  lightText: {
    color: '#000000',
  },
  themeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    width: '45%',
    padding: 10,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    marginTop: '5%',
    borderRadius: 25,
  },
  circleButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#414141',
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedButton: {
    backgroundColor: '#FFA500',
  },
  circleButtonText: {
    color: '#fff',
    fontSize: 16,
  },
});

export default LoginScreen;