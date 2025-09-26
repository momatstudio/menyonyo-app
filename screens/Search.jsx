import {
  View,
  Text,
  StyleSheet,
  TextInput,
  SafeAreaView,
  TouchableOpacity,
  FlatList,
} from "react-native";
import React, { useEffect, useRef } from "react";
import { Ionicons } from "@expo/vector-icons";
import CustomInput from "../components/homescreen/CustomInput";
import { deco, size } from "../data/style";
import { Image } from "react-native";
import { ScrollView } from "react-native";

export default function Search({ navigation }) {
  return (
    <>
      <View style={styles.view1}>
        <CustomInput placeholder={"Search for your favourate food"} />
      </View>
      <View style={styles.cardsContainer}>
        <FlatList
          data={[
            { key: "meal", image: require("../assets/meal.jpg") },
            { key: "pizza", image: require("../assets/pizza.jpg") },
            { key: "burger1", image: require("../assets/burger1.jpg") },
            { key: "kota", image: require("../assets/kota.jpg") },
            { key: "meal", image: require("../assets/meal.jpg") },
          ]}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Image source={item.image} style={styles.image} />
              <Text style={styles.text1}>{item.key}</Text>
            </View>
          )}
          keyExtractor={(item, index) => index.toString()}
          numColumns={2}
          columnWrapperStyle={{
            justifyContent: "space-between",
            marginBottom: 10,
          }}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  view1: {
    alignItems: "center",
    backgroundColor: "white",
  },
  container: {
    justifyContent: "center",
    alignItems: "center",
    height: 50,
    width: "85%",
    borderWidth: 2,
    borderColor: "black",
  },
  cardsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    margin: 12,
  },
  card: {
    alignItems: "center",
    width: size.ScreenWidth - 150,
    height: 150,
    borderWidth: 1,
    borderColor: deco.gray2,
    borderRadius: 10,
    marginTop: 10,
  },
  image: {
    resizeMode: "cover",
    width: size.ScreenWidth - 212,
    height: 100,
    borderTopRightRadius: 10,
    borderTopLeftRadius: 10,
  },
  text1: {
    padding: 10,
    fontWeight: 500,
  },
});
