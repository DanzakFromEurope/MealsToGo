import { StyleSheet, Text, View } from "react-native";
import styled from "styled-components/native";

import { RestaurantCard } from "../components/RestaurantsView/restaurant_card.component";
import { SearchBarComp } from "../components/search_bar.component";

const StyledView = styled.View`
  padding: ${(props) => props.theme.space[3]};
`;

export const RestaurantsView = () => (
  <StyledView>
    <SearchBarComp />
    <RestaurantCard />
  </StyledView>
);
