import { View, Text, StatusBar } from 'react-native'
import React from 'react'

const StyleStatusBar = () => {
  return (
    <View>
        <StatusBar
        barStyle={'dark-content'} //barstyle e ke garnxa bane tyo mobile ma top ma wifi, network testo bar lai style dine ho tinta matra hunxa
        // dark-container,light and default
        backgroundColor={'red'}
        hidden={false} //it hide that bar if true it show if false it hide
        />
      <Text>StatusBar</Text>
    </View>
  )
}

export default StyleStatusBar