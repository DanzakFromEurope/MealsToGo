import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";

export default function List() {
  return (
    <View style={styles.container}>
      <Text>List</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "blue",
    flex: 1,
  },
});
