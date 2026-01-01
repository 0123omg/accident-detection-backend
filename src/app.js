import React, { useEffect, useState } from "react";
import { Text, View, Alert, StyleSheet } from "react-native";
import { Accelerometer } from "expo-sensors";
import * as Location from "expo-location";
import axios from "axios";

// 🌍 GLOBAL SERVER URL (Render / Railway / etc.)
const BACKEND_URL = "https://accident-backend.onrender.com";

export default function App() {
  const [accel, setAccel] = useState({ x: 0, y: 0, z: 0 });

  useEffect(() => {
    Accelerometer.setUpdateInterval(300);
    const sub = Accelerometer.addListener(data => {
      setAccel(data);
      detectAccident(data);
    });
    return () => sub.remove();
  }, []);

  const detectAccident = ({ x, y, z }) => {
    const magnitude = Math.sqrt(x*x + y*y + z*z);
    if (magnitude > 2.5) {
      Alert.alert(
        "🚨 Accident Detected",
        "Sending alert to server",
        [{ text: "OK", onPress: sendAlert }]
      );
    }
  };

  const sendAlert = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        Alert.alert("Location permission denied");
        return;
      }

      const loc = await Location.getCurrentPositionAsync({});
      await axios.post(`${BACKEND_URL}/api/incidents`, {
        latitude: loc.coords.latitude,
        longitude: loc.coords.longitude,
        confidence: 0.9,
        source: "Expo App",
        time: new Date().toISOString()
      });

      Alert.alert("✅ Alert sent successfully");
    } catch (err) {
      console.log(err);
      Alert.alert("❌ Server connection failed");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Accident Detection App (Expo)</Text>
      <Text>X: {accel.x.toFixed(2)}</Text>
      <Text>Y: {accel.y.toFixed(2)}</Text>
      <Text>Z: {accel.z.toFixed(2)}</Text>
      <Text style={styles.note}>Shake phone to simulate accident</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 20 },
  note: { marginTop: 20, color: "gray" }
});
