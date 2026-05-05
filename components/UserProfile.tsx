import { View, Text } from 'react-native'
import React from 'react'
import { UserDataProps } from '../models/UserData'
import UserHeader from './UserHeader'
import UserDetails from './UserDetails'

export default function UserProfile({ name, age, city, occupation }: UserDataProps) {
  return (
    <View>
      <UserHeader name={name} occupation={occupation} />
      <UserDetails age={age} city={city} />
    </View>
  )
}