import { View, Text, StyleSheet } from "react-native";
import React from "react";
import { UserDataProps } from "../models/UserData";

type UserDetailsProps = Pick<UserDataProps, "age" | "city">;

export default function UserDetails({ age, city }: UserDetailsProps) {
  return (
    <View>
      <Text style={styles.AdditionalText}>Edad: {age}</Text>
      <Text style={styles.AdditionalText}>Ciudad: {city}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  AdditionalText: {
    fontSize: 16,
    color: "gray",
  },
});
