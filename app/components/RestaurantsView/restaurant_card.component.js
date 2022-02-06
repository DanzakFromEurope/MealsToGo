import React from "react";
import { Text, View, StyleSheet } from "react-native";
import { Card } from "react-native-paper";
import styled from "styled-components/native";
import { SvgXml } from "react-native-svg";

import star from "../../assets/star";

const CardView = styled.View`
  padding-top: ${(props) => props.theme.space[3]};
`;

const StyledCard = styled(Card)`
  background-color: ${(props) => props.theme.colors.ui.quaternary};
`;

const CardTitle = styled.Text`
  font-family: ${(props) => props.theme.fonts.body};
  font-size: ${(props) => props.theme.fontSizes.title};
`;

const Address = styled.Text`
  font-family: ${(props) => props.theme.fonts.body};
  font-size: ${(props) => props.theme.fontSizes.caption};
`;

const Info = styled.View`
  padding-left: ${(props) => props.theme.space[2]};
  padding-bottom: ${(props) => props.theme.space[2]};
`;

const Rating = styled.View`
  flex-direction: row;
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
    rating = 5,
    isClosedTemporarily,
  } = restaurant;

  const ratingArray = Array.from(new Array(Math.floor(rating)));

  return (
    <CardView>
      <StyledCard>
        <Info>
          <CardTitle>{name}</CardTitle>
          <Rating>
            {ratingArray.map(() => (
              <SvgXml xml={star} width={30} height={30} />
            ))}
          </Rating>
          <Address>{address}</Address>
        </Info>
        <Card.Cover key={name} source={{ uri: photos[0] }} />
      </StyledCard>
    </CardView>
  );
};
