// useState and useEffect from react core
import { useState, useEffect } from "react";

// Basic UI elements
import { Text, View, StyleSheet, Button } from "react-native";

// Imported main qrScan and Camera APIs
import { CameraView, Camera } from "expo-camera";

// Imported Navigation For Pages
import { useNavigation } from "@react-navigation/native";


export default function App({ route }) {

  // Ask for camera permissions variables
  const [hasPermission, setHasPermission] = useState(null);

  // scannedStatus after reading Qr Variables
  const [scanned, setScanned] = useState(false);

  // Navigator Declaration
  const navigation = useNavigation();

  // barcode data to pass-on to next page
  const [BarData, setBarData] = useState('');


  const sendUser = route.params?.sendUser;
  const sendUserMain = sendUser;

  // Function to get access to camera permissions
  useEffect(() => {
    const getCameraPermissions = async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === "granted");
    };
    getCameraPermissions();
  }, []);


  // Function called when qr scanning is done to navigate to main page with bardata 
  useEffect(() => {
    if (scanned && BarData) {
      navigation.navigate('mainScreen', { newData: BarData, sendUserMain: sendUserMain });
    }
  }, [scanned, BarData]);


  // set values for non iteration of bardata scanned 
  const handleBarcodeScanned = ({ type, data }) => {
    setScanned(true);
    setBarData(data);
  };


  // validate check permissions
  if (hasPermission === null) {
    return <Text>Requesting for camera permission</Text>;
  }

  if (hasPermission === false) {
    return <Text>No access to camera</Text>;
  }


  // Body
  return (
    <View style={styles.container}>

      {/* Camera View Used With QrScanner */}
      <CameraView
        onBarcodeScanned={scanned ? undefined : handleBarcodeScanned}
        barcodeScannerSettings={{
          barcodeTypes: ["qr", "pdf417"],
        }}
        style={StyleSheet.absoluteFillObject}
      />

      {/* Conditional Rendering after scan */}
      {scanned && (
        <Button title="Done" onPress={() => setScanned(false)} />
      )}


    </View>

  );
}


// CSS for Styling
const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
    justifyContent: "center",
  },
});

