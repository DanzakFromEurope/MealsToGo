import React from "react";
import { StyleSheet, SafeAreaView, StatusBar, Platform } from "react-native";
import styled from "styled-components/native";
import { ThemeProvider } from "styled-components/native";

import { theme } from "./app/infrastructure/theme";
import { RestaurantsView } from "./app/views/restaurants.view";

//posible iOS error because of platform specific "StatusBar.currentHeight", but the condition should make it work
const StyledSafeAreaView = styled.SafeAreaView`
  flex: 1;
  padding-top: ${Platform.OS === "android" ? StatusBar.currentHeight : 0}px;
`;

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <StyledSafeAreaView>
        <RestaurantsView />
      </StyledSafeAreaView>
    </ThemeProvider>
  );
}
