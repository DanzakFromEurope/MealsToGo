import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";

function ListViewComp() {
  return (
    <View style={styles.container}>
      <Text>List</Text>
    </View>
  );
}

export default ListViewComp;

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "blue",
    flex: 1,
  },
});
