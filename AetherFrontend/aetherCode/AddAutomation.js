import React, { useState, useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import DropDownPicker from "react-native-dropdown-picker";
import { ThemeContext } from './ThemeContext';

const AddAutomation = () => {
  const navigation = useNavigation();
  const { theme } = useContext(ThemeContext);
  const isDarkTheme = theme === 'dark';
  const [deviceName, setDeviceName] = useState('');
  const [deviceType, setDeviceType] = useState('');
  const [deviceLocation, setDeviceLocation] = useState('');
  const [openType, setOpenType] = useState(false);
  const [valueType, setValueType] = useState(null);
  const [itemsType, setItemsType] = useState([
    { label: "Light", value: "light" },
    { label: "Thermostat", value: "thermostat" },
    { label: "Camera", value: "camera" },
  ]);
  const [openBrand, setOpenBrand] = useState(false);
  const [valueBrand, setValueBrand] = useState(null);
  const [itemsBrand, setItemsBrand] = useState([
    { label: "A", value: "light" },
    { label: "B", value: "thermostat" },
    { label: "C", value: "camera" },
  ]);
  const [openLocation, setOpenLocation] = useState(false);
  const [valueLocation, setValueLocation] = useState(null);
  const [itemsLocation, setItemsLocation] = useState([
    { label: "Living Room", value: "living_room" },
    { label: "Bedroom", value: "bedroom" },
    { label: "Kitchen", value: "kitchen" },
  ]);
  const [openAccess, setOpenAccess] = useState(false);
  const [valueAccess, setValueAccess] = useState(null);
  const [itemsAccess, setItemsAccess] = useState([
    { label: "Full", value: "living_room" },
    { label: "Guest", value: "bedroom" },
  ]);

  return (
    <View style={[styles.container, isDarkTheme ? styles.darkContainer : styles.lightContainer]}>
      <View style={styles.headerContainer}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={[styles.headerText, !isDarkTheme && styles.lightText]}>Add Automation</Text>
      </View>

      {/* Form */}
      <View style={styles.formContainer}>
        <TextInput
          style={[styles.input, !isDarkTheme && styles.lightInput]}
          placeholder="Automation Name"
          placeholderTextColor={isDarkTheme ? "#888" : "#000"}
          value={deviceName}
          onChangeText={setDeviceName}
        />

        <DropDownPicker
          open={openType}
          value={valueType}
          items={itemsType}
          setOpen={setOpenType}
          setValue={setValueType}
          setItems={setItemsType}
          placeholder="Select Device Type"
          style={[styles.dropdown, !isDarkTheme && styles.lightDropdown]}
          containerStyle={{ zIndex: 2000 }}
          dropDownContainerStyle={[styles.dropDownContainer, !isDarkTheme && styles.lightDropDownContainer]}
          placeholderStyle={[styles.placeholderStyle, !isDarkTheme && styles.lightPlaceholderStyle]}
          textStyle={[styles.textStyle, !isDarkTheme && styles.lightTextStyle]}
        />

        <DropDownPicker
          open={openBrand}
          value={valueBrand}
          items={itemsBrand}
          setOpen={setOpenBrand}
          setValue={setValueBrand}
          setItems={setItemsBrand}
          placeholder="Select Device Brand"
          style={[styles.dropdown, !isDarkTheme && styles.lightDropdown]}
          containerStyle={{ zIndex: 1500 }}
          dropDownContainerStyle={[styles.dropDownContainer, !isDarkTheme && styles.lightDropDownContainer]}
          placeholderStyle={[styles.placeholderStyle, !isDarkTheme && styles.lightPlaceholderStyle]}
          textStyle={[styles.textStyle, !isDarkTheme && styles.lightTextStyle]}
        />

        <DropDownPicker
          open={openLocation}
          value={valueLocation}
          items={itemsLocation}
          setOpen={setOpenLocation}
          setValue={setValueLocation}
          setItems={setItemsLocation}
          placeholder="Select Device Location"
          style={[styles.dropdown, !isDarkTheme && styles.lightDropdown]}
          containerStyle={{ zIndex: 1000 }}
          dropDownContainerStyle={[styles.dropDownContainer, !isDarkTheme && styles.lightDropDownContainer]}
          placeholderStyle={[styles.placeholderStyle, !isDarkTheme && styles.lightPlaceholderStyle]}
          textStyle={[styles.textStyle, !isDarkTheme && styles.lightTextStyle]}
        />

        <DropDownPicker
          open={openAccess}
          value={valueAccess}
          items={itemsAccess}
          setOpen={setOpenAccess}
          setValue={setValueAccess}
          setItems={setItemsAccess}
          placeholder="Select Device Access"
          style={[styles.dropdown, !isDarkTheme && styles.lightDropdown]}
          containerStyle={{ zIndex: 500 }}
          dropDownContainerStyle={[styles.dropDownContainer, !isDarkTheme && styles.lightDropDownContainer]}
          placeholderStyle={[styles.placeholderStyle, !isDarkTheme && styles.lightPlaceholderStyle]}
          textStyle={[styles.textStyle, !isDarkTheme && styles.lightTextStyle]}
        />
      </View>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Add Device</Text>
      </TouchableOpacity>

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
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    position: 'relative',
    marginTop: '5%',
  },
  backButton: {
    position: 'absolute',
    left: 20,
    backgroundColor: '#414141',
    width: 40,
    height: 40,
    justifyContent: 'center',
    borderRadius: 20,
    alignItems: 'center',
  },
  headerText: {
    color: 'white',
    fontSize: 25,
  },
  lightText: {
    color: '#000000',
  },
  formContainer: {
    width: '90%',
    marginTop: '15%',
  },
  input: {
    backgroundColor: '#404040',
    color: '#fff',
    paddingLeft: '5%',
    marginBottom: '7%',
    fontSize: 16,
    borderRadius: 25,
    height: '12%',
  },
  lightInput: {
    backgroundColor: '#DDDDDD',
    color: '#000',
  },
  dropdown: {
    backgroundColor: '#414141',
    marginBottom: 20,
    color: '#fff',
    borderRadius: 25,
    borderWidth: 0,
    marginBottom: '7%',
  },
  lightDropdown: {
    backgroundColor: '#DDDDDD',
  },
  dropDownContainer: {
    backgroundColor: '#414141',
    borderWidth: 0,
  },
  lightDropDownContainer: {
    backgroundColor: '#DDDDDD',
  },
  placeholderStyle: {
    color: 'rgba(255, 255, 255, 0.5)',
    paddingLeft: '2%',
  },
  lightPlaceholderStyle: {
    color: 'rgba(0, 0, 0, 0.5)',
  },
  textStyle: {
    color: '#fff',
    paddingLeft: '2%',
  },
  lightTextStyle: {
    color: '#000',
  },
  button: {
    width: '90%',
    padding: 10,
    backgroundColor: '#708C69',
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    height: '6%',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
  },
});

export default AddAutomation;