import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';

const Account = ({ navigation }) => {
  const [form, setForm] = useState({ first_name: '', last_name: '', email: '', phone: '', password: '', confirmPassword: '' });

  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    try {
      const response = await fetch('http://127.0.0.1:8000/account/', {
        method: 'GET',
        headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer YOUR_TOKEN' }
      });

      if (response.ok) {
        const data = await response.json();
        setForm({ ...data, password: '', confirmPassword: '' });
      } else {
        Alert.alert('Error', 'Failed to fetch user details.');
      }
    } catch (error) {
      Alert.alert('Error', 'Could not connect to server.');
    }
  };

  const handleChange = (field, value) => {
    setForm({ ...form, [field]: value });
  };

  const handleSaveChanges = async () => {
    if (form.password && form.password !== form.confirmPassword) {
      Alert.alert('Error', 'Passwords must match!');
      return;
    }

    try {
      const response = await fetch('http://127.0.0.1:8000/account/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer YOUR_TOKEN' },
        body: JSON.stringify({
          first_name: form.first_name,
          last_name: form.last_name,
          email: form.email,
          phone: form.phone,
          password: form.password || undefined,
        }),
      });

      const data = await response.json();
      if (response.ok) {
        Alert.alert('Success', 'Account details updated successfully!');
        navigation.goBack();
      } else {
        Alert.alert('Error', data.error || 'Update failed.');
      }
    } catch (error) {
      Alert.alert('Error', 'Could not connect to server.');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
      <View style={styles.lineContainer}>
        <TouchableOpacity style={styles.backbutton} onPress={() => navigation.goBack()}>
          <Text style={{ color: '#FFFFFF', fontSize: 20 }}>&lt;</Text>
        </TouchableOpacity>
        <Text style={styles.heading}>Account</Text>
      </View>

      <View style={styles.formContainer}>
        <TextInput style={styles.input} placeholder="First Name" placeholderTextColor="#fff" value={form.first_name} onChangeText={(text) => handleChange('first_name', text)} />
        <TextInput style={styles.input} placeholder="Last Name" placeholderTextColor="#fff" value={form.last_name} onChangeText={(text) => handleChange('last_name', text)} />
        <TextInput style={styles.input} placeholder="Email" placeholderTextColor="#fff" value={form.email} autoCapitalize="none" onChangeText={(text) => handleChange('email', text)} />
        <TextInput style={styles.input} placeholder="Phone Number" placeholderTextColor="#fff" value={form.phone} onChangeText={(text) => handleChange('phone', text)} />
        <TextInput style={styles.input} placeholder="New Password" placeholderTextColor="#fff" secureTextEntry onChangeText={(text) => handleChange('password', text)} />
        <TextInput style={styles.input} placeholder="Confirm New Password" placeholderTextColor="#fff" secureTextEntry onChangeText={(text) => handleChange('confirmPassword', text)} />
      </View>

      <TouchableOpacity style={styles.button} onPress={handleSaveChanges}>
        <Text style={styles.buttonText}>Save Changes</Text>
      </TouchableOpacity>

      <View style={{ height: 250 }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollContainer: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', paddingVertical: '5%', backgroundColor: '#212121' },
  heading: { fontSize: 25, color: '#ffffff', margin: '5%', right: '4%' },
  lineContainer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', width: '90%' },
  backbutton: { width: '10%', height: '25%', borderRadius: 20, backgroundColor: '#404040', justifyContent: 'center', alignItems: 'center', marginRight: '0%', right: '20%' },
  formContainer: { width: '100%', alignItems: 'center', marginTop: '0%' },
  input: { width: '80%', padding: '4%', marginVertical: '2%', backgroundColor: '#404040', borderRadius: 25, color: '#fff', fontSize: 16 },
  button: { width: '80%', padding: '3%', backgroundColor: '#708C69', borderRadius: 25, alignItems: 'center', marginTop: '5%' },
  buttonText: { color: '#fff', fontSize: 18 }
});

export default Account;
