import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import { UserDataProps } from '../models/UserData'

type UserHeaderProps = Pick<UserDataProps, 'name' | 'occupation'>

export default function UserHeader({ name, occupation }: UserHeaderProps) {
  return (
    <View>
      <Text style={styles.NameText}>Nombre: {name}</Text>
      <Text style={styles.AdditionalText}>Ocupación: {occupation}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
    NameText: {
        fontSize: 18,
        fontWeight: 'bold'
    },
    AdditionalText: {
        fontSize: 16,
        color: 'gray'
    }
})