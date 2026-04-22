import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

const ContactSupport = ({ navigation }) => {
  const [message, setMessage] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [showInput, setShowInput] = useState(true);

  const handleSend = () => {
    if (message.trim() === '') return;

    setConfirmation("Great! Our team will get back to you within 24 hours!");
    setMessage('');
    setShowInput(false);

    setTimeout(() => {
      setConfirmation('');
      setShowInput(true);
    }, 5000);
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
      <View style={styles.lineContainer}>
        <TouchableOpacity style={styles.backbutton} onPress={() => navigation.goBack()}>
          <Text style={{ color: '#FFFFFF', fontSize: 20 }}>&lt;</Text>
        </TouchableOpacity>
        <Text style={styles.heading}>Contact Support</Text>
      </View>

      {confirmation ? <Text style={styles.confirmation}>{confirmation}</Text> : null}

      {showInput && (
        <View style={styles.formContainer}>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Enter your message..."
            placeholderTextColor="#fff"
            multiline
            numberOfLines={6}
            value={message}
            onChangeText={setMessage}
          />
        </View>
      )}

      {showInput && (
        <TouchableOpacity style={styles.button} onPress={handleSend}>
          <Text style={styles.buttonText}>Send</Text>
        </TouchableOpacity>
      )}

      <View style={{ height: 250 }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollContainer: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', paddingVertical: '5%', backgroundColor: '#212121' },
  heading: { fontSize: 25, color: '#ffffff', margin: '5%', right: '4%' },
  lineContainer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', width: '100%' },
  backbutton: { width: '10%', height: '25%', borderRadius: 20, backgroundColor: '#404040', justifyContent: 'center', alignItems: 'center', right: '20%' },
  formContainer: { width: '100%', alignItems: 'center', marginTop: '0%' },
  input: { width: '80%', padding: '4%', marginVertical: '2%', backgroundColor: '#404040', borderRadius: 25, color: '#fff', fontSize: 16 },
  textArea: { height: 150, textAlignVertical: 'top' },
  confirmation: { width: '80%', color: '#ffffff', fontSize: 18, textAlign: 'center', marginBottom: '5%' },
  button: { width: '80%', padding: '3%', backgroundColor: '#708C69', borderRadius: 25, alignItems: 'center', marginTop: '5%' },
  buttonText: { color: '#fff', fontSize: 18 },
});

export default ContactSupport;
