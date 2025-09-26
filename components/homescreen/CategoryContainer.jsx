import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";
import React, { useState } from "react";
import { deco } from "../../data/style";

export default function CategoryContainer({
  item,
  selectedCategory,
  handleCategoryPress,
}) {
  return (
    <TouchableOpacity key={item.id} onPress={() => handleCategoryPress(item)}>
      <View
        style={[
          styles.categoryContainer,
          selectedCategory?.id === item.id && styles.selectedCategoryButton,
        ]}
      >
        <View style={styles.image}>
          <Image
            source={{ uri: item.src }}
            style={{
              width: 55,
              height: 55,
              resizeMode: "cover",
              borderRadius: 25,
            }}
          />
        </View>
        <Text style={styles.categoryContainerText}>{item.category}</Text>
      </View>
    </TouchableOpacity>
  );
}
const styles = StyleSheet.create({
  categoryContainer: {
    justifyContent: "center",
    alignItems: "center",
    // backgroundColor: deco.gray2,
    // borderColor: deco.gray2,
    borderRadius: 40,
    // borderWidth: 1,
    height: 100,
    width: 70,
    marginRight: 10,
    marginBottom: 10,
  },
  selectedCategoryButton: {
    // backgroundColor: deco.gray2,
  },
  categoryContainerText: {
    fontWeight: "bold",
    fontSize: 14,
    color: deco.black,
  },
  image: {
    justifyContent: "center",
    alignItems: "center",
    height: 70,
    width: 70,
    borderRadius: 50,
    borderWidth: 1,
    borderColor: deco.primary2,
    overflow: "hidden",
    marginBottom: 5,
    padding: 5,
    backgroundColor: deco.primary2,
  },
});
