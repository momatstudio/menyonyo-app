import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useReducer, useEffect } from "react";

const defaultState = {
  user: { verified: false }, // start as false by default
};

const reducer = (state, action) => {
  switch (action.type) {
    case "VERIFICATION_CODE_CORRECT":
      return {
        ...state,
        user: { verified: true },
      };

    case "LOGOUT_USER":
      return {
        ...state,
        user: { verified: false },
      };

    default:
      return state;
  }
};

export const Auth = createContext(null);

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, defaultState);

  // Load user from AsyncStorage on mount
  useEffect(() => {
    (async () => {
      const storedUser = await AsyncStorage.getItem("user");
      if (storedUser) {
        dispatch({ type: "RESTORE_USER", payload: JSON.parse(storedUser) });
      }
    })();
  }, []);

  // Persist user when it changes
  useEffect(() => {
    AsyncStorage.setItem("user", JSON.stringify(state.user));
  }, [state.user]);

  return (
    <Auth.Provider value={{ state, dispatch }}>
      {children}
    </Auth.Provider>
  );
};
