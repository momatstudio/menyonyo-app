import { MaterialIcons } from "@expo/vector-icons";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Slide from "../Slide";
import { images } from "../../data";
import { deco, size } from "../../data/style";

export default function CategoryList({ restaurants, navigation }) {
  // Container
  const renderContainer = ({ item }) => (
    <TouchableOpacity
      onPress={() => navigation.navigate("SingleRestuarant")}
      style={styles.container}
    >
      <View style={styles.card}>
        <View style={styles.image}>
          <Image
            source={{ uri: item.image }}
            style={{
              height: 140,
              width: "100%",
              overflow: "hidden",
              zIndex: 50,
              borderTopRightRadius: 10,
              borderTopLeftRadius: 10,
            }}
          />
        </View>
        <Text style={styles.donationHeadingText}>{item.name}</Text>
        <Text style={styles.donationDescriptionText}>
          {item.address.substr(0, 60) + (item.address.length > 60 ? "..." : "")}
        </Text>
        <View style={styles.donationSubText}>
          <Text style={styles.period}>
            {"Price Range: " + item.price_range}
          </Text>
          <TouchableOpacity>
            <MaterialIcons
              name="favorite-border"
              size={20}
              style={{ color: "white" }}
            />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderCategory = ({ item, index }) => (
    <>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <View style={styles.categoryTitle}>
          <Text style={{ fontWeight: "800", fontSize: 20 }}>
            {item.category}
          </Text>
          <Text style={{ color: deco.gray }}>Local fast food corner</Text>
        </View>
        <TouchableOpacity>
          <Text style={styles.viewAllText}>View All</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={item.restaurants}
        renderItem={renderContainer}
        keyExtractor={(restItem, restIndex) =>
          restItem.id ? restItem.id.toString() : `rest-${restIndex}`
        }
        horizontal
        showsHorizontalScrollIndicator={false}
      />
    </>
  );

  return (
    <FlatList
      data={restaurants}
      keyExtractor={(item, index) =>
        item.category ? item.category.toString() : `cat-${index}`
      }
      vertical
      showsVerticalScrollIndicator={false}
      style={{ marginBottom: 0, zIndex: 50 }}
      renderItem={renderCategory}
      contentContainerStyle={{ paddingVertical: 20, marginBottom: 250 }}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 10,
  },
  card: {
    width: "100%",
    height: 220,
    // paddingTop: 2,
    borderWidth: 1,
    borderColor: deco.primary,
    borderRadius: 10,
    backgroundColor: deco.white,
    marginBottom: 15,
  },
  image: {
    flex: 1,
    height: 120,
    width: size.ScreenWidth - 90,
    borderRadius: 10,
    // margin: 10,
  },
  donationHeadingText: {
    fontSize: 15,
    paddingBottom: 2,
    paddingLeft: 10,
    fontWeight: "bold",
  },
  donationDescriptionText: {
    fontSize: 12,
    paddingLeft: 10,
  },
  period: {
    paddingRight: 10,
    // alignSelf: "flex-end",
    fontSize: 10,
    fontWeight: "bold",
  },
  donationSubText: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingLeft: 10,
    paddingRight: 10,
    height: 30,
  },
  categoryTitle: {
    paddingBottom: 10,
    // paddingTop: 15,
    padding: 10,
  },
  viewAllText: {
    paddingBottom: 10,
    color: deco.primary,
    padding: 10,
  },
});
