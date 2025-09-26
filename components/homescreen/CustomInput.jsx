import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Touchable,
  TouchableOpacity,
} from "react-native";
import { deco, size } from "../../data/style";
import { Feather } from "@expo/vector-icons";

export default function CustomInput({ placeholder }) {
  return (
    <View style={styles.address}>
      <Feather
        name="search"
        size={24}
        style={{ color: deco.primary, paddingRight: 10 }}
      />
      <TextInput placeholder={placeholder} style={styles.input1} />
      <TouchableOpacity>
        <Feather name="git-pull-request" size={24} color={deco.primary} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  address: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: deco.primary2,
    height: 50,
    width: size.ScreenWidth - 20,
    borderRadius: 40,
    marginVertical: 20,
    paddingHorizontal: 10,
  },
  input1: {
    width: size.ScreenWidth - 100,
    fontSize: 16,
    color: "black",
    fontWeight: "bold",
  },
});
