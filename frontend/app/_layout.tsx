
import React, { useEffect } from "react";
import { Stack } from "expo-router";
import { Provider, useDispatch } from "react-redux";

import { store, AppDispatch } from "../src/redux/store";
import { restoreSession } from "../src/redux/features/authSlice";

function AppNavigator() {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(restoreSession());
  }, [dispatch]);

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="(auth)" />
      <Stack.Screen name="item/[id]" />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <Provider store={store}>
      <AppNavigator />
    </Provider>
  );
}
