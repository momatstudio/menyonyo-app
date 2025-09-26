import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Dimensions,
  TextInput,
} from "react-native";
import React, { useState } from "react";
import CategoryContainer from "./CategoryContainer";
import { Fontisto } from "@expo/vector-icons";
import { deco, size } from "../../data/style";
import CustomInput from "./CustomInput";

export default function Categories({ navigation, restaurants }) {
  const [selectedCategory, setSelectedCategory] = useState(null);

  const handleCategoryPress = (category) => {
    if (selectedCategory !== category) {
      setSelectedCategory(category);
    }
  };
  return (
    <View style={styles.category}>
      <FlatList
        data={restaurants}
        renderItem={({ item }) => (
          <CategoryContainer
            item={item}
            selectedCategory={selectedCategory}
            handleCategoryPress={handleCategoryPress}
          />
        )}
        keyExtractor={(item, index) => index}
        // keyExtractor={(item) => item.id.toString()}
        horizontal
        showsHorizontalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  category: {
    width: Dimensions.get("window").width - 20,
  },
});
