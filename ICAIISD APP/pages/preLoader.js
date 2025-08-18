import { Text,  StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import axios from 'axios';
import { useState, useEffect } from 'react';
export default function App() {
    const [statusString, setStatusString] = useState(null);
    const checkApi = async () => {
        try {
            useEffect(() => {
                setStatusString("Connecting");
            }, []); // runs only once
            console.log("Trying to connect with API");
            const res = await axios.get(`http://192.168.142.97:3000/check`);
            setTimeout(console.log("Hello"),2000);
            console.log("Connection to Api Successfull!");
            

        } catch (error) {
            useEffect(() => {
                setStatusString("Connecting to API Failed!");
            }, []);
            console.log(error);
        }

    };  
    checkApi();

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.paragraph}>
        {statusString}
      </Text>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#ecf0f1',
    padding: 8,
  },
  paragraph: {
    margin: 24,
    fontSize: 25,
    // fontWeight: 'bold',
    textAlign: 'center',
  },
});
