// UI imports 
import { View, Text, TouchableOpacity, StyleSheet, } from 'react-native';

// Imported Safe Area View
import { SafeAreaView } from 'react-native-safe-area-context';

// Page Navigator import
import { useNavigation } from '@react-navigation/native';

// useEffect and useState import from react
import { useEffect, useState } from 'react';

// npm install axios, axios import for api fetching
import axios from 'axios';


export default function MainPage({ route }) {

  // memberQrEmail to show Email, memberQrName to show Name, scannedStatus to show Status
  const [memberQrEmail, setMemberQrEmail] = useState('');
  const [memberQrName, setMemberQrName] = useState('');
  const [memberQrScannedStatus, setMemberQrScannedStatus] = useState('');
  const [scannedStatusChecked, setScannedStatusChecked] = useState('');

  // Initialization of Page Navigator
  const navigation = useNavigation();

  // Getting Data From qrScanner Page using parameters 
  const userNameStored = route.params?.userNameStored;
  const newData = (route.params?.newData);
  var sendUser = userNameStored;
  var getUserMain = route.params?.sendUserMain;
  if(getUserMain != null){
    sendUser = getUserMain;
  }


  // Function to Connect With API using Axios with Error Handling
  const fetchUsers = async (qrId) => {
    try {

      // Connect To Api
      try {
        await axios.get(`https://expressappqrscannercloudhosted.onrender.com/check`);
      } catch (error) {
        alert("Cannot Connect To Api")
      }
      const res = await axios.get(`https://expressappqrscannercloudhosted.onrender.com/qrId/${qrId}`);
      const storedQrData = res.data;
      setMemberQrName(storedQrData.memberName);
      setMemberQrEmail(storedQrData.memberEmail);

      // Entry Scanned Logic ->
      if (storedQrData.scannedStatus === 0) {
        setScannedStatusChecked('read');
      }
      else {
        setScannedStatusChecked('not read');
      }
      // console.log(res.data); // Debugger

    } catch (err) {
      // alert("No Such User!");
      setScannedStatusChecked('No Such User');
      // console.log(err);

    }
  };


  // Authenticate And Communication
  if (newData == null) {
    // Do nothing Initially
  }
  else {
    try {
      // Fetch user if newData is passed from qrScanner Page, See Definition
      useEffect(() => {
        fetchUsers(newData);
      }, []);
    } catch (error) {
      alert("Cannot fetch ID");
    }
  }


  // Body FrontEnd
  return (
    <SafeAreaView style={styles.container}>

      <View style={styles.navbar}>
        <Text style={styles.navTitle}>ICAIISD2025</Text>
        <Text style={styles.navUser}>{userNameStored} {getUserMain}</Text>
      </View>

      <TouchableOpacity style={styles.scanButton}>
        <Text style={styles.scanButtonText} onPress={() => navigation.replace('qrScanner', { sendUser: sendUser })}>Click to Scan</Text>
      </TouchableOpacity>


      <View style={styles.statusBox}>
        <Text style={styles.statusTitle}>Status</Text>
        <Text style={styles.statusText}>Name: {memberQrName}</Text>
        <Text style={styles.statusText}>Email: {memberQrEmail}</Text>
        <Text style={styles.statusLog}>{scannedStatusChecked}</Text>
      </View>

    </SafeAreaView>
  );
}


// CSS 
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', alignItems: 'center' },

  navbar: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#3f51b5',
    paddingVertical: 15,
    paddingHorizontal: 20,
  },
  navTitle: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
  navUser: { color: '#fff', fontSize: 16 },

  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '90%',
    marginTop: 15,
  },
  smallButton: {
    borderWidth: 1,
    borderColor: '#C6285D',
    borderRadius: 5,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  buttonText: { color: '#C6285D', fontWeight: 'bold' },

  scanButton: {
    backgroundColor: '#3f51b5',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 25,
    marginVertical: '20%',
  },
  scanButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },

  statusBox: {
    width: '90%',
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 15,
    // alignItems: 'center',
    borderRadius: 8,
    height: "40%",
  },
  statusTitle: { fontWeight: 'bold', fontSize: 22, marginBottom: 10, textAlign: 'center' },
  statusText: { fontSize: 20, marginVertical: 5 },
  statusLog: { fontSize: 25, marginVertical: 50, textAlign: 'center' },

  logo: {
    width: '80%',
    height: 60,
    marginTop: 30,
    marginBottom: 10,
  },
});
