import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const Jsx = () => {
    let name ="kill"

    const myAge = () => {
        return 22;
    }
  return (
    <View>
      <Text style={{color: "green", fontSize: 34}}>jsxcvcvv</Text>
      <Text style={{color: "green", fontSize: 34}}>{name}</Text>
      <Text style={{color: "green", fontSize: 34}}>{3+4}</Text>
      <Text style={{color: "green", fontSize: 34}}>{myAge()}</Text>
    </View>
  )
}

// jsx mean when ues indoe {} like this style i wrote
// let taike another eg i make a name fun and to call that we use id etc now in this use just call that inside the {} 
// jsx = javascript syntax extension
export default Jsx
