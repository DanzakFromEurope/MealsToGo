import React from "react";
import { StyleSheet, SafeAreaView, StatusBar, Platform } from "react-native";
import styled from "styled-components/native";
import { ThemeProvider } from "styled-components/native";

import {
  useFonts as useOswald,
  Oswald_400Regular,
  useFonts,
} from "@expo-google-fonts/oswald";
import { useFonts as useLato, Lato_400Regular } from "@expo-google-fonts/lato";

import { theme } from "./app/infrastructure/theme";
import { RestaurantsView } from "./app/views/restaurants.view";

//posible iOS error because of platform specific "StatusBar.currentHeight", but the condition should make it work
const StyledSafeAreaView = styled.SafeAreaView`
  flex: 1;
  padding-top: ${Platform.OS === "android" ? StatusBar.currentHeight : 0}px;
`;

export default function App() {
  const [oswaldLoaded] = useOswald({
    Oswald_400Regular,
  });

  const [latoLoaded] = useLato({
    Lato_400Regular,
  });

  if (!oswaldLoaded || !latoLoaded) {
    return null;
  }

  return (
    <ThemeProvider theme={theme}>
      <StyledSafeAreaView>
        <RestaurantsView />
      </StyledSafeAreaView>
    </ThemeProvider>
  );
}
