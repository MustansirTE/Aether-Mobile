import React, { useContext } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ThemeContext } from './ThemeContext';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const SettingScreen = () => {
  const navigation = useNavigation();
  const { theme, toggleTheme } = useContext(ThemeContext);

  const handleLogout = async () => {
    try {
      const response = await fetch('http://127.0.0.1:8000/logout/', {
        method: 'POST',
        credentials: 'include', 
      });
  
      if (response.ok) {
         navigation.replace('Login');
      } else {
        console.error('Logout failed');
      }
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  const navigateToAccount = () => {
    navigation.navigate('Account');
  };

  const navigateToContactSupport = () => {
    navigation.navigate('ContactSupport');
  };

  const navigateToDeleteAccount = () => {
    navigation.navigate('DeleteAccount');
  };
  
  const isDarkTheme = theme === 'dark';

  return (
    <ScrollView style={[styles.container, isDarkTheme ? styles.darkContainer : styles.lightContainer]} contentContainerStyle={styles.contentContainer}>
      <Text style={[styles.header, isDarkTheme ? styles.darkText : styles.lightText]}>Settings</Text>

      <TouchableOpacity style={[styles.button, isDarkTheme ? styles.darkButton : styles.lightButton]} onPress={navigateToAccount}>
        <Text style={[styles.buttonText, isDarkTheme ? styles.darkText : styles.lightText]}>Account</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, isDarkTheme ? styles.darkButton : styles.lightButton]} onPress={() => navigation.navigate('GenerateGuest')}>
        <Text style={[styles.buttonText, isDarkTheme ? styles.darkText : styles.lightText]}>Generate Guest ID</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={[styles.button, isDarkTheme ? styles.darkButton : styles.lightButton]} onPress={() => alert('FAQ Pressed!')}>
        <Text style={[styles.buttonText, isDarkTheme ? styles.darkText : styles.lightText]}>FAQ</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, isDarkTheme ? styles.darkButton : styles.lightButton]} onPress={navigateToContactSupport}>
        <Text style={[styles.buttonText, isDarkTheme ? styles.darkText : styles.lightText]}>Contact Support</Text>
      </TouchableOpacity>

      <View style={[styles.themeBox, isDarkTheme ? styles.darkButton : styles.lightButton]}>
        <View style={styles.lineContainer}>
          <TouchableOpacity style={[styles.themeButton, theme === 'light' && styles.selectedThemeButton]} onPress={() => toggleTheme('light')}>
            <MaterialCommunityIcons name="white-balance-sunny" size={35} color={!isDarkTheme ? "#FFFFFF" : "#FFFFFF"} />
          </TouchableOpacity>

          <TouchableOpacity style={[styles.themeButton, theme === 'dark' && styles.selectedThemeButton]} onPress={() => toggleTheme('dark')}>
            <MaterialCommunityIcons name="moon-waning-crescent" size={35} color={isDarkTheme ? "#FFFFFF" : "#FFFFFF"} />
          </TouchableOpacity>
        </View>
      </View>

      <TouchableOpacity style={[styles.button, { backgroundColor: '#F4A258' }]} onPress={handleLogout}>
        <Text style={styles.buttonText}>Logout</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, { backgroundColor: 'rgb(155, 34, 34)' }]} onPress={navigateToDeleteAccount}>
        <Text style={styles.buttonText}>Delete Account</Text>
      </TouchableOpacity>

      <View style={styles.spacer}></View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  darkContainer: {
    backgroundColor: '#212121',
  },
  lightContainer: {
    backgroundColor: '#FFFFFF',
  },
  contentContainer: {
    alignItems: 'center',
    paddingVertical: '20%',
  },
  header: {
    fontSize: 25,
    marginBottom: '5%',
  },
  darkText: {
    color: '#ffffff',
  },
  lightText: {
    color: '#000000',
  },
  button: {
    padding: '5%',
    alignItems: 'left',
    borderRadius: 100,
    width: '90%',
    marginVertical: '3%',
  },
  darkButton: {
    backgroundColor: '#414141',
  },
  lightButton: {
    backgroundColor: '#DDDDDD',
  },
  buttonText: {
    fontSize: 18,
  },
  spacer: {
    height: 50,
  },
  themeBox: {
    width: '90%',
    borderRadius: 30,
    marginVertical: '3%',
    padding: '5%',
  },
  themeText: {
    marginLeft: '1%',
    marginBottom: '5%',
    fontSize: 20,
  },
  lineContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
  },
  themeButton: {
    padding: '5%',
    alignItems: 'center',
    borderRadius: 100,
    width: '45%',
  },
  selectedThemeButton: {
    backgroundColor: '#FFA500',
  },
  selectedThemeText: {
    color: '#FFFFFF',
  },
  unselectedThemeText: {
    color: '#FFFFFF',
  },
  lightUnselectedThemeText: {
    color: '#000000',
  },
});

export default SettingScreen;