import React, { useContext, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ThemeContext } from './ThemeContext';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const HomeScreen = () => {
  const navigation = useNavigation();
  const { theme, toggleTheme } = useContext(ThemeContext);
  const [isSwitchOn, setIsSwitchOn] = useState(false);
  const [temperature, setTemperature] = useState(22);
  const [selectedMode, setSelectedMode] = useState(null);

  const handleLogout = () => {
    navigation.replace('Login');
  };

  const isDarkTheme = theme === 'dark';

  const toggleSwitch = () => setIsSwitchOn(previousState => !previousState);

  const increaseTemperature = () => {
    if (isSwitchOn) {
      setTemperature(prevTemp => prevTemp + 1);
    }
  };

  const decreaseTemperature = () => {
    if (isSwitchOn) {
      setTemperature(prevTemp => prevTemp - 1);
    }
  };

  const handleModeSelect = (mode) => {
    setSelectedMode(mode);
  };

  return (
    <ScrollView style={[styles.container, isDarkTheme ? styles.darkContainer : styles.lightContainer]} contentContainerStyle={styles.contentContainer}>
      <View style={styles.lineContainer}>
        <Text style={[styles.header, isDarkTheme ? styles.darkText : styles.lightText]}>Welcome User,</Text>
        <TouchableOpacity style={styles.notif} onPress={toggleTheme}>
          <MaterialCommunityIcons name="bell" size={24} color={isDarkTheme ? "#ffffff" : "#000000"} />
        </TouchableOpacity>
      </View>

      <View style={styles.thermostat}>
        <View style={styles.thermostatLine}>
          <Text style={[styles.header, isDarkTheme ? styles.darkText : styles.lightText]}>Thermostat</Text>
          <Switch
            trackColor={{ false: "#008000", true: "#008000" }}
            thumbColor={isSwitchOn ? "#ffffff" : "#f4f3f4"}
            ios_backgroundColor="#3e3e3e"
            onValueChange={toggleSwitch}
            value={isSwitchOn}
            style={{ marginBottom: '5%' }}
          />
        </View>
        <View style={styles.temperatureControl}>
          <TouchableOpacity onPress={decreaseTemperature} style={styles.tempButton}>
            <MaterialCommunityIcons name="minus" size={24} color="#ffffff" />
          </TouchableOpacity>
          <Text style={[styles.temperatureText, isDarkTheme ? styles.darkText : styles.lightText]}>{temperature}°C</Text>
          <TouchableOpacity onPress={increaseTemperature} style={styles.tempButton}>
            <MaterialCommunityIcons name="plus" size={24} color="#ffffff" />
          </TouchableOpacity>
        </View>
        <View style={styles.temperatureModes}>
          <TouchableOpacity
            style={[styles.modeButton, selectedMode === 'warm' && styles.selectedModeButton]}
            onPress={() => handleModeSelect('warm')}
          >
            <MaterialCommunityIcons name="white-balance-sunny" size={24} color="#ffffff" />
            <Text style={[styles.modeText, isDarkTheme ? styles.darkText : styles.lightText]}>Warm</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.modeButton, selectedMode === 'eco' && styles.selectedModeButton]}
            onPress={() => handleModeSelect('eco')}
          >
            <MaterialCommunityIcons name="leaf" size={24} color="#ffffff" />
            <Text style={[styles.modeText, isDarkTheme ? styles.darkText : styles.lightText]}>Eco</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.modeButton, selectedMode === 'cold' && styles.selectedModeButton]}
            onPress={() => handleModeSelect('cold')}
          >
            <MaterialCommunityIcons name="snowflake" size={24} color="#ffffff" />
            <Text style={[styles.modeText, isDarkTheme ? styles.darkText : styles.lightText]}>Cold</Text>
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.energy}>

      </View>

      <View style={styles.ambienceLineContainer}>
        <Text style={[styles.header, isDarkTheme ? styles.darkText : styles.lightText]}>Ambience</Text>
        <TouchableOpacity style={styles.notif} onPress={() => navigation.navigate('AutomationScreen')}>
          <MaterialCommunityIcons name="arrow-right" size={24} color={isDarkTheme ? "#ffffff" : "#000000"} style={{backgroundColor: '#414141', padding: '1%', borderRadius:25}}/>
        </TouchableOpacity>
      </View>

      <View style={styles.spacer}/>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  spacer: {
    height: 100,
  },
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
    fontSize: 22,
    marginBottom: '5%',
  },
  darkText: {
    color: '#ffffff',
  },
  lightText: {
    color: '#000000',
  },
  lineContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '85%',
  },
  notif: {
    marginBottom: '5%',
  },
  thermostat: {
    width: '80%',
    height: '55%',
    backgroundColor: '#404040',
    marginTop: '5%',
    borderRadius: 25,
    padding: 20,
  },
  thermostatLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
  },
  temperatureControl: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '7%',
  },
  tempButton: {
    backgroundColor: '#FFA500',
    borderRadius: 50,
    padding: 10,
  },
  temperatureText: {
    fontSize: 42,
  },
  temperatureModes: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginTop: '7%',
  },
  modeButton: {
    alignItems: 'center',
    width: '30%',
    height: '75%',
    justifyContent: 'center',
    backgroundColor: '#212121',
    borderRadius: 75,
  },
  selectedModeButton: {
    backgroundColor: '#708C69',
  },
  modeText: {
    marginTop: 5,
    fontSize: 16,
  },
  energy: {
    width: '90%',
    height: '50%',
    backgroundColor: '#404040',
    borderRadius: 25,
    marginTop: '8%',
  },
  ambienceLineContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '85%',
    marginTop: '6%',
  },
});

export default HomeScreen;