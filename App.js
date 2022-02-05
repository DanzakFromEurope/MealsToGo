import React from "react";
import { StyleSheet, SafeAreaView, StatusBar, Platform } from "react-native";

import { RestaurantsView } from "./app/views/restaurants.view";

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <RestaurantsView />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },
});
