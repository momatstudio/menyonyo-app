import {
  View,
  Text,
  StyleSheet,
  Image,
  Dimensions,
  TouchableOpacity,
  TextInput,
} from "react-native";
import React, { useContext, useRef, useState } from "react";
import { AntDesign } from "@expo/vector-icons";
import { PhoneAuthProvider } from "firebase/auth";
import { auth, firebaseConfig } from "../utils/firebase";
import { Auth } from "../utils/store/authContext/reducer";
import { VERIFICATION_ID_RECIEVED } from "../utils/store/authContext/constants";

export default function SignInWithPhoneNo({ navigation }) {
  const { dispatch } = useContext(Auth);
  const recaptchaVerifier = useRef(null);
  const [phoneNumber, setPhoneNumber] = useState("");

  const sendVerificationHandler = async () => {
    if (!phoneNumber.startsWith("+")) {
      alert("Phone number must include country code, e.g. +27712345678");
      return;
    }

    try {
      const phoneProvider = new PhoneAuthProvider(auth);
      const verificationId = await phoneProvider.verifyPhoneNumber(
        phoneNumber
        // recaptchaVerifier.current
      );

      // save to context
      dispatch({
        type: VERIFICATION_ID_RECIEVED,
        payload: { verificationId },
      });

      navigation.navigate("Phone Verification", {
        verificationId,
      });
    } catch (error) {
      console.log("Error sending verification:", error);
      alert("Failed to send verification code. Please try again.");
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <AntDesign name="back" size={24} color="black" style={{ left: 10 }} />
        </TouchableOpacity>
      </View>
      <Image
        style={{ height: 100, width: 100 }}
        source={require("../assets/adaptive-icon.png")}
      />{" "}
      plugins: [ 'react-native-reanimated/plugin', // ...other plugins ]
      <Text style={styles.text1}>Enter Phone Number</Text>
      <View style={styles.textInputs}>
        <TextInput
          style={styles.input}
          value={phoneNumber}
          placeholder="e.g. +27712345678"
          onChangeText={setPhoneNumber}
          keyboardType="phone-pad"
          autoComplete="tel"
        />

        <TouchableOpacity
          style={[styles.button, styles.button1]}
          onPress={sendVerificationHandler}
        >
          <Text style={styles.buttonText}>SEND VERIFICATION CODE</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    alignItems: "center",
    paddingTop: 20,
  },
  header: {
    width: Dimensions.get("window").width,
  },
  text1: {
    fontSize: 30,
    fontWeight: "300",
    paddingTop: 25,
    paddingBottom: 40,
  },
  textInputs: {
    alignItems: "center",
  },
  input: {
    borderBottomWidth: 1,
    width: Dimensions.get("window").width - 100,
    height: 50,
    marginBottom: 15,
    borderColor: "#000",
    padding: 0,
  },
  button: {
    justifyContent: "center",
    alignItems: "center",
    width: 250,
    height: 50,
    borderRadius: 40,
    marginBottom: 10,
  },
  button1: {
    backgroundColor: "#000",
  },
  buttonText: {
    color: "white",
  },
});
