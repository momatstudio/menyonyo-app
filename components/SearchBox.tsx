import { StyleSheet, View } from "react-native";
import CustomInput from "./homescreen/CustomInput";

const SearchBox = () => {
  return (
    <View style={styles.view1}>
      <CustomInput placeholder={"Search for your favourate food"} />
    </View>
  );
};
export default SearchBox;

const styles = StyleSheet.create({
  view1: {
    alignItems: "center",
    backgroundColor: "white",
  },
});
