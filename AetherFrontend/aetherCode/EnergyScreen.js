import React from 'react';
import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Switch, Button } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const EnergyScreen = () => {
  const navigation = useNavigation();

  const handleLogout = () => {
    navigation.replace('Login');
  };

  return (
    <View style={styles.container}>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#212121',
  },
  contentContainer: {
    alignItems: 'center',
    paddingVertical: '20%',
  },
  header: {
    fontSize: 25,
    color: '#ffffff',
    marginBottom: '5%',
  },
  button: {
    backgroundColor: '#414141',
    padding: '5%',
    alignItems: 'left',
    borderRadius: 100,
    width: '90%',
    marginVertical: '3%',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
  },
  spacer: {
    height: 50,
  },
  themeBox: {
    width: '90%',
    backgroundColor: '#414141',
    borderRadius: 30,
    marginVertical: '3%',
    padding: '5%',
  },
  lineContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
  },
  themeButton: {
    backgroundColor: '#212121',
    padding: '5%',
    alignItems: 'center',
    borderRadius: 100,
    width: '45%',
  },
});

export default EnergyScreen;