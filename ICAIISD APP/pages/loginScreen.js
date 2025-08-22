import { useState } from 'react';

// Simple react element for UI 
import {  View, Text, TextInput, TouchableOpacity, StyleSheet, Image } from 'react-native';

// Safe Are View 
import { SafeAreaView } from 'react-native-safe-area-context';

// Navigation to transfer through pages
import { useNavigation } from '@react-navigation/native';

// axios module to fetch APIs
import axios from 'axios';


const LoginScreen = () => {

  const [id, setId] = useState('');
  const [password, setPassword] = useState('');

// Navigator Declaration 
  const navigation = useNavigation();

//  Main Function For Authentication With Database 
const fetchUsers = async (userId) => {
  try {
 
  // Connect to API: Change to LocalHost Per Need
    const res = await axios.get(`https://expressappqrscannercloudhosted.onrender.com/userId/${userId}`);

    // Data Debugger:
    // console.log(res.data);  

  // Data User Entered and will be checked with Database 
    const storedData = res.data;
    const storedPassword = storedData.userPassword;
    const storedUsername = storedData.userName;
 
    // Main Authetication Conditionals
    if(password == storedPassword) {
      // alert("Success!");
      navigation.replace("mainScreen", {userNameStored : storedUsername}) 
    }
    else{
      alert("Wrong Password!")
    }

  } catch (err) {
    alert("Login Error!");
  }
};


  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>ICAIISD2025</Text>
      </View>

      {/* Login Card */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Member Login</Text>

        <Text style={styles.label}>ID:</Text>
        <TextInput
          style={styles.input}
          value={id}
          onChangeText={setId}
          placeholder="Enter ID"
        />

        <Text style={styles.label}>Password :</Text>
        <TextInput
          style={styles.input}
          value={password}
          onChangeText={setPassword}
          placeholder="Enter Password"
          secureTextEntry
        />
    
        <TouchableOpacity style={styles.button} onPress={() => fetchUsers(id)}>
          {/* navigation.replace("main", {userId : id}) */}
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>

        <Text style={styles.note}>
          NOTE :{"\n"}
          Remember your Password.{"\n"}
          Login Carefully.
        </Text>
      </View>
    </SafeAreaView>
  );
};


// CSS for UI Styling
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    alignItems: 'center',
  },
  header: {
    width: '100%',
    backgroundColor: '#D32F5B',
    paddingVertical: 15,
    alignItems: 'center',
  },
  headerText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  card: {
    width: '85%',
    backgroundColor: '#fff',
    marginTop: '40%',
    padding: 20,
    borderRadius: 5,
    elevation: 5, // shadow for Android
    shadowColor: '#000', // shadow for iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  cardTitle: {
    color: '#D32F5B',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  label: {
    fontWeight: 'bold',
    marginTop: 10,
  },
  input: {
    backgroundColor: '#e0e0e0',
    height: 40,
    borderRadius: 5,
    paddingHorizontal: 10,
    marginTop: 5,
  },
  button: {
    backgroundColor: '#D32F5B',
    marginTop: 20,
    paddingVertical: 10,
    borderRadius: 5,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  note: {
    fontSize: 12,
    color: '#000',
    textAlign: 'center',
    marginTop: 15,
  },
  logo: {
    width: 250,
    height: 60,
    marginTop: 30,
  },
});

export default LoginScreen;