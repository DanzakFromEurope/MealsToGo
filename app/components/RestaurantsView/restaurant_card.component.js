import React from "react";
import { Text, View, StyleSheet } from "react-native";
import { Card } from "react-native-paper";
import styled from "styled-components";

// prettier-ignore
const CardView = styled.View`
  paddingTop: 10;
`;

export const RestaurantCard = ({ restaurant = {} }) => {
  const {
    name = "Restaurant Name",
    logo,
    photos = [
      "https://www.adorama.com/alc/wp-content/uploads/2018/02/BBBURGER8-1024x683-825x465.jpg",
    ],
    address = "23. prosince 9856, Hradec Králové",
    isOpenNow = true,
    rating = 4,
    isClosedTemporarily,
  } = restaurant;

  return (
    <CardView>
      <Card style={styles.card}>
        <Card.Title title={name} />
        <Card.Cover
          key={name}
          style={styles.cover}
          source={{ uri: photos[0] }}
        />
      </Card>
    </CardView>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "white",
  },
  cover: {
    backgroundColor: "white",
  },
});
