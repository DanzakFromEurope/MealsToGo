import React from "react";
import { Text, View } from "react-native";
import { Card } from "react-native-paper";

export const RestaurantCard = ({ restaurant = {} }) => {
  const {
    name = "Restaurant Name",
    logo,
    photos = "https://www.adorama.com/alc/wp-content/uploads/2018/02/BBBURGER8-1024x683-825x465.jpg",
    address = "23. prosince 9856, Hradec Králové",
    isOpenNow = true,
    rating = 4,
    isClosedTemporarily,
  } = restaurant;

  return (
    <View>
      <Text>{name}</Text>
    </View>
  );
};
