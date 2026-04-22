import React, { useState, useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ThemeContext } from './ThemeContext';

const AutomationScreen = () => {
  const navigation = useNavigation();
  const { theme } = useContext(ThemeContext);
  const isDarkTheme = theme === 'dark';
  const [selected, setSelected] = useState('Automation');
  const [inputValue, setInputValue] = useState('');

  const handlePress = (device) => {
    setSelected(device);
    setInputValue(''); // Clear input value when changing selection
  };

  const handlePlusButtonPress = () => {
    if (selected === 'Automation') {
      navigation.navigate('AddAutomation');
    } else if (selected === 'Ambience') {
      navigation.navigate('AddAmbience');
    } else if (selected === 'Tools') {
      navigation.navigate('AddTools');
    }
  };

  const getPlaceholderText = () => {
    if (selected === 'Automation') {
      return 'Search Automations';
    } else if (selected === 'Ambience') {
      return 'Search Ambience';
    } else if (selected === 'Tools') {
      return 'Search Tools';
    }
    return 'Search Devices';
  };

  return (
    <View style={[styles.container, isDarkTheme ? styles.darkContainer : styles.lightContainer]}>
      <View style={styles.buttonContainer}>
        {['Automation', 'Ambience', 'Tools'].map((device) => (
          <TouchableOpacity key={device} style={[styles.deviceBox, selected === device && styles.selectedDeviceBox]} onPress={() => handlePress(device)}>
            <Text style={[styles.deviceText, !isDarkTheme && styles.lightText]}>{device}</Text>
          </TouchableOpacity>
        ))}
      </View>
    
      {/* Input Field with Plus Button */}
      <View style={[styles.inputContainer, !isDarkTheme && styles.lightInputContainer]}>
        <TextInput
          style={[styles.input, !isDarkTheme && styles.lightInput]}
          placeholder={getPlaceholderText()}
          placeholderTextColor={isDarkTheme ? "#888" : "#000"}
          value={inputValue}
          onChangeText={setInputValue}
        />
        <TouchableOpacity style={styles.plusButton} onPress={handlePlusButtonPress}>
          <Text style={styles.plusButtonText}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingTop: '15%',
    flex: 1,
  },
  darkContainer: {
    backgroundColor: '#212121',
  },
  lightContainer: {
    backgroundColor: '#FFFFFF',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '90%',
    paddingVertical: 10,
  },
  deviceBox: {
    flex: 1,
    height: 60,
    borderRadius: 30,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 5,
  },
  selectedDeviceBox: {
    backgroundColor: '#FFA500',
    paddingHorizontal: '2%',
  },
  deviceText: {
    fontSize: 21,
    color: '#ffffff',
  },
  lightText: {
    color: '#000000',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '90%',
    marginTop: 20,
    backgroundColor: '#404040',
    borderRadius: 25,
    height: 50,
  },
  lightInputContainer: {
    backgroundColor: '#DDDDDD',
  },
  input: {
    flex: 1,
    padding: 14,
    color: '#fff',
    fontSize: 16,
  },
  lightInput: {
    color: '#000',
  },
  plusButton: {
    paddingHorizontal: 20,
    backgroundColor: '#FFA500',
    borderTopRightRadius: 25,
    borderBottomRightRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
  },
  plusButtonText: {
    color: '#fff',
    fontSize: 30,
    lineHeight: 30,
  },
});

export default AutomationScreen;