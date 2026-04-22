import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import HomeScreen from './HomeScreen';
import Settings from './Settings';
import Account from './Account';
import DeleteAccount from './DeleteAccount';
import ContactSupport from './ContactSupport';
import LoginScreen from './LoginScreen';
import LoginPage from './LoginPage';
import GuestLogin from './GuestLogin';
import GenerateGuest from './GenerateGuest';
import Member from './Member';
import EnergyScreen from './EnergyScreen';
import DeviceScreen from './DeviceScreen';
import AutomationScreen from './AutomationScreen';
import AddDevice from './AddDevice';
import AddAutomation from './AddAutomation';
import AddAmbience from './AddAmbience';
import AddTools from './AddTools';
import { ThemeProvider } from './ThemeContext';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const Main = () => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      headerShown: false,
      tabBarIcon: ({ focused, color, size }) => {
        let iconName;

        if (route.name === 'Home') {
          iconName = focused ? 'home' : 'home';
        } else if (route.name === 'Energy') {
          iconName = focused ? 'lightning-bolt' : 'lightning-bolt';
        } else if (route.name === 'Devices') {
          iconName = focused ? 'devices' : 'devices';
        } else if (route.name === 'Automation') {
          iconName = focused ? 'robot-industrial' : 'robot-industrial';
        } else if (route.name === 'Settings') {
          iconName = focused ? 'account' : 'account';
        }

        // You can return any component that you like here!
        return <MaterialCommunityIcons name={iconName} size={size} color={color} />;
      },
      tabBarStyle: { 
        backgroundColor: '#404040', 
        position: 'absolute',
        marginBottom: 20,
        marginHorizontal: 15,
        borderRadius: 100,
        borderColor: '#404040',
        height: 60,
      },
      tabBarActiveTintColor: '#F4A258',
      tabBarInactiveTintColor: '#FFFFFF',
    })}
  >
    <Tab.Screen name="Home" component={HomeScreen} />
    <Tab.Screen name="Energy" component={EnergyScreen} />
    <Tab.Screen name="Devices" component={DeviceScreen} />
    <Tab.Screen name="Automation" component={AutomationScreen} />
    <Tab.Screen name="Settings" component={Settings} />
  </Tab.Navigator>
);

const App = () => {
  return (
    <ThemeProvider>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Member" component={Member} />
          <Stack.Screen name="LoginPage" component={LoginPage} />
          <Stack.Screen name="GuestLogin" component={GuestLogin} />
          <Stack.Screen name="GenerateGuest" component={GenerateGuest} />
          <Stack.Screen name="Account" component={Account} />
          <Stack.Screen name="Settings" component={Settings} />
          <Stack.Screen name="DeleteAccount" component={DeleteAccount} />
          <Stack.Screen name="ContactSupport" component={ContactSupport} />
          <Stack.Screen name="Main" component={Main} />
          <Stack.Screen name="AddDevice" component={AddDevice} />
          <Stack.Screen name="AddAutomation" component={AddAutomation} />
          <Stack.Screen name="AddAmbience" component={AddAmbience} />
          <Stack.Screen name="AddTools" component={AddTools} />
        </Stack.Navigator>
      </NavigationContainer>
    </ThemeProvider>
  );
};

export default App;