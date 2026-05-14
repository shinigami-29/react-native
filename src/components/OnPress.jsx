import { View, Text, Button } from 'react-native'
import React from 'react'

const OnPress = () => {
  let name = 'trijwol'
     const getName = (name) => {
      name = 'shakya'
        console.warn('Name: ', name);
     };
  return (
    <View>
      <Text style={{ fontSize: 30}}>{name}</Text>
      {/* <Button title='meow'onPress={getName}/> */}
      <Button title='meow'onPress={() => getName("trijwol")}/>
    </View>
  )
}

export default OnPress