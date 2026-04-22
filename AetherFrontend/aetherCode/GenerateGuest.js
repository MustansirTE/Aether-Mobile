import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Alert, FlatList, StyleSheet, ScrollView } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';

const GenerateGuest = ({ navigation }) => {
    const [rooms, setRooms] = useState([]);
    const [selectedRooms, setSelectedRooms] = useState([]);
    const [guestCode, setGuestCode] = useState(null);
    const [houseId, setHouseId] = useState(null);
    const [countdown, setCountdown] = useState(10);
    const [timerActive, setTimerActive] = useState(false);
    const [guestId, setGuestId] = useState(null);
    const [departureDate, setDepartureDate] = useState(new Date());
    const [showPicker, setShowPicker] = useState(false);

    useEffect(() => {
        fetch('http://127.0.0.1:8000/add_guest/')
            .then(response => response.json())
            .then(data => setRooms(data.rooms))
            .catch(error => console.error(error));
    }, []);

    useEffect(() => {
        let timer;
        if (timerActive && countdown > 0) {
            timer = setTimeout(() => setCountdown(countdown - 1), 1000);
        } else if (countdown === 0 && guestId) {
            deleteGuest();
        }
        return () => clearTimeout(timer);
    }, [countdown, timerActive, guestId]);

    const toggleRoomSelection = (roomId) => {
        setSelectedRooms(prev => prev.includes(roomId) ? prev.filter(id => id !== roomId) : [...prev, roomId]);
    };

    const generateGuestCode = () => {
        fetch('http://127.0.0.1:8000/add_guest/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                rooms: selectedRooms,
                departure_date: departureDate.toISOString().split('T')[0] // Format date as YYYY-MM-DD
            })
        })
        .then(response => response.json())
        .then(data => {
            if (data.error) {
                Alert.alert('Error', data.error);
            } else {
                setGuestCode(data.code);
                setHouseId(data.house);
                setGuestId(data.guest_id);
                setTimerActive(true);
                setCountdown(10);
            }
        })
        .catch(error => console.error(error));
    };

    const deleteGuest = () => {
        if (!guestId) return;

        fetch(`http://127.0.0.1:8000/delete_guest/${guestId}/`, {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' }
        })
        .then(response => response.json())
        .then(() => {
            Alert.alert('Guest Code Expired', 'Try again');
            navigation.navigate('Settings');
        })
        .catch(error => console.error(error));
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                    <Text style={{ color: '#fff', fontSize: 20 }}>{'<'}</Text>
                </TouchableOpacity>
                <Text style={styles.heading}>Add a New Guest</Text>
            </View>

            <Text style={styles.sectionTitle}>Select Rooms</Text>

            <FlatList
                data={rooms || []}
                keyExtractor={(item) => item.room_id?.toString() || Math.random().toString()}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        style={[
                            styles.roomButton,
                            selectedRooms.includes(item.room_id) && styles.roomSelected
                        ]}
                        onPress={() => toggleRoomSelection(item.room_id)}
                    >
                        <Text style={styles.roomText}>{item.name || "Unnamed Room"}</Text>
                    </TouchableOpacity>
                )}
                contentContainerStyle={styles.listContainer}
                showsHorizontalScrollIndicator={false}
                horizontal
            />

            <Text style={styles.sectionTitle}>Select Departure Date</Text>

            <TouchableOpacity style={styles.dateButton} onPress={() => setShowPicker(true)}>
                <Text style={styles.dateButtonText}>{departureDate.toDateString()}</Text>
            </TouchableOpacity>

            {showPicker && (
                <DateTimePicker
                    value={departureDate}
                    mode="date"
                    display="default"
                    onChange={(event, selectedDate) => {
                        setShowPicker(false);
                        if (selectedDate) setDepartureDate(selectedDate);
                    }}
                />
            )}

            <TouchableOpacity style={styles.button} onPress={generateGuestCode}>
                <Text style={styles.buttonText}>Generate Code</Text>
            </TouchableOpacity>

            {guestCode && (
                <Text style={styles.planLabel}>Guest Code: {guestCode}</Text>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, alignItems: 'center', backgroundColor: '#212121', paddingVertical: 20 },
    header: { flexDirection: 'row', alignItems: 'center', width: '100%', padding: 10 },
    backButton: { padding: 10, backgroundColor: '#404040', borderRadius: 10 },
    heading: { fontSize: 22, color: '#ffffff', marginLeft: 10 },
    sectionTitle: { fontSize: 18, color: '#fff', marginVertical: 10 },
    listContainer: { paddingHorizontal: 10, paddingVertical: 10 },
    roomButton: {
        width: 120,
        height: 50,
        backgroundColor: '#333',
        padding: 15,
        marginHorizontal: 5,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center'
    },
    roomSelected: { backgroundColor: '#708C69' },
    roomText: { color: 'white', fontSize: 16, textAlign: 'center' },
    dateButton: {
        backgroundColor: '#333',
        padding: 10,
        borderRadius: 10,
        alignItems: 'center',
        marginBottom: 10
    },
    dateButtonText: { color: '#fff', fontSize: 16 },
    button: { width: '80%', padding: 12, backgroundColor: '#708C69', borderRadius: 25, alignItems: 'center', marginTop: 10 },
    buttonText: { color: '#fff', fontSize: 18 },
    planLabel: { color: '#fff', fontSize: 18, marginTop: 10 }
});

export default GenerateGuest;
