import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import React from "react";
import { Fontisto, MaterialIcons } from "@expo/vector-icons";
import Entypo from "@expo/vector-icons/Entypo";
import { deco } from "../../data/style";

export default function Address({ navigation }) {
  return (
    <View style={styles.container}>
      <View>
        <Text style={{ color: deco.gray, fontWeight: "bold" }}>
          Deliver Now
        </Text>
        <TouchableOpacity
          style={styles.location}
          onPress={() => navigation.navigate("Delivery Address")}
        >
          <Text style={styles.text1}>Ga-Maphalle</Text>
          <Entypo name="chevron-small-down" size={24} color={deco.primary} />
        </TouchableOpacity>
      </View>

      <TouchableOpacity onPress={() => navigation.navigate("Cart")}>
        <Fontisto name="shopping-basket" size={25} color={deco.primary} />
      </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    // backgroundColor: "blue",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    height: 50,
    width: "100%",
    paddingLeft: 10,
    paddingRight: 10,
  },
  location: {
    flexDirection: "row",
    // justifyContent: "center",
    alignItems: "center",
    // height: 50,
  },
  text1: { fontWeight: "600", fontSize: 16 },
});
