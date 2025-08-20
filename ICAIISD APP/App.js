// App.js
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// All Pages Imported from pages folder for navigator
import loginScreen from './pages/loginScreen';
import mainScreen from './pages/mainScreen';
import qrScanner from './pages/qrScanner';

// Created A Stack Navigator Instance
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="loginScreen" screenOptions={{headerShown:false}}>
        <Stack.Screen name="loginScreen" component={loginScreen} />
        <Stack.Screen name="mainScreen" component={mainScreen} />
        <Stack.Screen name="qrScanner" component={qrScanner} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
