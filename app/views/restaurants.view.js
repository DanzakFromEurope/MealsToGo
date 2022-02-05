import { StyleSheet, Text, View } from "react-native";

import { RestaurantCard } from "../components/RestaurantsView/restaurant_card.component";
import { SearchBarComp } from "../components/search_bar.component";

export const RestaurantsView = () => (
  <View style={styles.container}>
    <SearchBarComp />
    <RestaurantCard />
  </View>
);

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
});
