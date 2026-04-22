import React, { useState, useContext } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ThemeContext } from './ThemeContext';

const DeviceScreen = () => {
  const navigation = useNavigation();
  const { theme } = useContext(ThemeContext);
  const isDarkTheme = theme === 'dark';
  const [selected, setSelected] = useState('All');
  const [inputValue, setInputValue] = useState('');

  const handlePress = (device) => {
    setSelected(device);
  };

  const navigateToAddDevicePage = () => {
    navigation.navigate('AddDevice');
  };

  return (
    <View style={[styles.container, isDarkTheme ? styles.darkContainer : styles.lightContainer]}>
      <View style={styles.scrollWrapper}>
        <ScrollView horizontal contentContainerStyle={styles.horizontalScrollContainer} showsHorizontalScrollIndicator={false}>
          {['All', 'Living Room', 'Bedroom', 'Kitchen'].map((device) => (
            <TouchableOpacity key={device} style={[styles.deviceBox, selected === device && styles.selectedDeviceBox]} onPress={() => handlePress(device)}>
              <Text style={[styles.deviceText, !isDarkTheme && styles.lightText]}>{device}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Input Field with Plus Button */}
      <View style={[styles.inputContainer, !isDarkTheme && styles.lightInputContainer]}>
        <TextInput style={[styles.input, !isDarkTheme && styles.lightInput]} placeholder="Search Devices" placeholderTextColor={isDarkTheme ? "#888" : "#000"} value={inputValue} onChangeText={setInputValue}/>
        <TouchableOpacity style={styles.plusButton} onPress={navigateToAddDevicePage}>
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
  scrollWrapper: {
    width: '100%',
    alignItems: 'center',
  },
  horizontalScrollContainer: {
    flexDirection: 'row',
    paddingVertical: 10,
  },
  deviceBox: {
    width: 140,
    height: 60,
    borderRadius: 30,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 5,
  },
  selectedDeviceBox: {
    backgroundColor: '#F4A258',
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
    backgroundColor: '#F4A258',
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

export default DeviceScreen;