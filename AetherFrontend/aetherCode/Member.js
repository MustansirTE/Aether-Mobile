import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';

const Signup = ({ navigation }) => {
  const [form, setForm] = useState({ first_name: '', last_name: '', email: '', phone: '', password: '', confirmPassword: '', plan_type: 'home' });

  const handleChange = (field, value) => {
    setForm({ ...form, [field]: value });
  };

  const handleSignup = async () => {
    if (form.password !== form.confirmPassword) {
      Alert.alert('Error', 'Passwords must match!');
      return;
    }

    try {
      const response = await fetch('http://127.0.0.1:8000/signup/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ first_name: form.first_name, last_name: form.last_name, email: form.email, phone: form.phone, username: form.username, password: form.password, plan_type: form.planType })
      }
      );

      const data = await response.json();
      if (response.ok) {
        navigation.replace('Main');
      } else {
        Alert.alert('Signup Failed', data.error || 'Please check your details.');
      }
    } catch (error) {
      Alert.alert('Error', 'Could not connect to server');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
      <View style={styles.lineContainer}>
        <TouchableOpacity style={styles.backbutton} onPress={() => navigation.goBack()}>
          <Text style={{ color: '#FFFFFF', fontSize: 20 }}>&lt;</Text>
        </TouchableOpacity>
        <Text style={styles.heading}>Sign Up</Text>
      </View>

      <View style={styles.formContainer}>
        <TextInput style={styles.input} placeholder="First Name" placeholderTextColor="#fff" onChangeText={(text) => handleChange('first_name', text)} />
        <TextInput style={styles.input} placeholder="Last Name" placeholderTextColor="#fff" onChangeText={(text) => handleChange('last_name', text)} />
        <TextInput style={styles.input} placeholder="Email" placeholderTextColor="#fff" autoCapitalize="none" onChangeText={(text) => handleChange('email', text)} />
        <TextInput style={styles.input} placeholder="Phone Number" placeholderTextColor="#fff" onChangeText={(text) => handleChange('phone', text)} />
        <TextInput style={styles.input} placeholder="Password" placeholderTextColor="#fff" secureTextEntry onChangeText={(text) => handleChange('password', text)} />
        <TextInput style={styles.input} placeholder="Confirm Password" placeholderTextColor="#fff" secureTextEntry onChangeText={(text) => handleChange('confirmPassword', text)} />

        <Text style={styles.planLabel}>Select Plan:</Text>
        <View style={styles.planContainer}>
          <TouchableOpacity style={[styles.planButton, form.planType === 'home' && styles.planSelected]} onPress={() => handleChange('planType', 'home')}>
            <Text style={styles.planText}>Home</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.planButton, form.planType === 'business' && styles.planSelected]} onPress={() => handleChange('planType', 'business')}>
            <Text style={styles.planText}>Business</Text>
          </TouchableOpacity>
        </View>
      </View>

      <TouchableOpacity style={styles.button} onPress={handleSignup}>
        <Text style={styles.buttonText}>Sign Up</Text>
      </TouchableOpacity>

      <View style={{ height: 250 }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollContainer: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', paddingVertical: '5%', backgroundColor: '#212121' },
  heading: { fontSize: 25, color: '#ffffff', margin: '5%', right: '4%' },
  lineContainer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', width: '100%' },
  backbutton: { width: '10%', height: '25%', borderRadius: 20, backgroundColor: '#404040', justifyContent: 'center', alignItems: 'center', marginRight: '0%', right: '20%' },
  formContainer: { width: '100%', alignItems: 'center', marginTop: '0%' },
  input: { width: '80%', padding: '4%', marginVertical: '2%', backgroundColor: '#404040', borderRadius: 25, color: '#fff', fontSize: 16 },

  planLabel: { color: '#fff', fontSize: 18, marginTop: '5%', alignSelf: 'center' },
  planContainer: { flexDirection: 'row', justifyContent: 'center', width: '80%', marginTop: '3%' },
  planButton: { flex: 1, padding: '4%', backgroundColor: '#404040', borderRadius: 20, alignItems: 'center', marginHorizontal: '2%' },
  planSelected: { backgroundColor: '#708C69' },
  planText: { color: '#fff', fontSize: 16 },

  button: { width: '80%', padding: '3%', backgroundColor: '#708C69', borderRadius: 25, alignItems: 'center', marginTop: '5%' },
  buttonText: { color: '#fff', fontSize: 18 }
});

export default Signup;
