import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  StatusBar,
  Platform,
} from "react-native";

import SearchBarComp from "./app/components/search_bar";
import ListViewComp from "./app/components/list_view";

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <SearchBarComp />
      <ListViewComp />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },
});
