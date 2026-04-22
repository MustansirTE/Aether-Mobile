import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Alert } from "react-native";

const DeleteAccount = ({ navigation }) => {
  const handleDelete = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/delete_account/", {
        method: "POST",
        credentials: "include",
      });

      if (response.ok) {
        Alert.alert("Account Deleted", "Your account has been deleted.", [{ text: "OK", onPress: () => navigation.navigate("Login") }]);
      } else {
        Alert.alert("Error", "Something went wrong. Please try again.");
      }
    } catch (error) {
      Alert.alert("Error", "Network issue. Please try again.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.icon}>🫤</Text>
      <Text style={styles.message}>We are sad to see you go!{"\n"}Your account data will be lost permanently.</Text>
      <TouchableOpacity style={styles.button} onPress={handleDelete}>
        <Text style={styles.buttonText}>Confirm Delete</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#212121" },
  icon: { fontSize: 50, marginBottom: 20 },
  message: { color: "#FFF", fontSize: 18, textAlign: "center", marginBottom: 30 },
  button: { backgroundColor: "#D9534F", padding: 15, borderRadius: 10 },
  buttonText: { color: "#FFF", fontSize: 18 },
});

export default DeleteAccount;
