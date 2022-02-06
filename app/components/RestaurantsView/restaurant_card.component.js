import React from "react";
import { Text, View, StyleSheet } from "react-native";
import { Card } from "react-native-paper";
import styled from "styled-components/native";

const CardView = styled.View`
  padding-top: 10px;
`;

const StyledCard = styled(Card)`
  background-color: ${(props) => props.theme.colors.ui.quaternary};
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
      <StyledCard>
        <Card.Title title={name} />
        <Card.Cover key={name} source={{ uri: photos[0] }} />
      </StyledCard>
    </CardView>
  );
};
