import AuthStack from "./AuthStack";
import { NavigationContainer } from "@react-navigation/native";
import { useContext, useEffect, useState } from "react";

import { Auth } from "../utils/store/authContext/reducer";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ActivityIndicator, View } from "react-native";
import HomeTabs from "./HomeTabs";

function ConditionalNavigations() {
  const {
    state: { user },
  } = useContext(Auth);

  const [userInfoFromAsyncStorage, setUserInfoFromAsyncStorage] =
    useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getDataInLocalstorageHandler() {
      try {
        const userData = await AsyncStorage.getItem("user");
        if (userData) {
          setUserInfoFromAsyncStorage(JSON.parse(userData));
        }
      } catch (e) {
        console.log("Error reading AsyncStorage", e);
      } finally {
        setLoading(false);
      }
    }

    getDataInLocalstorageHandler();
  }, []);

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center">
        <ActivityIndicator size="large" color="#000" />
      </View>
    );
  }

  // if (userInfoFromAsyncStorage?.verified || user?.verified) {
  return <HomeTabs />;
  // }
  //  else {
  //   return <AuthStack />;
  // }
}

export default function RootNavigator() {
  return (
    <NavigationContainer>
      <ConditionalNavigations />
    </NavigationContainer>
  );
}
