import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const Child = (props) => {
    // console.log(props.data)
    let count = props.data ;
    let mult = props.mult ;
  return (
    <View>
      <Text style={{ fontSize: 30 }}>Child</Text>

      {/* this done by direct taken from console.log */}
      {/* <Text style={{ fontSize: 30 }}>{props.data}</Text>  */}

       {/* this is done by making storing by making variable  */}
      <Text style={{ fontSize: 30 }}>{count}</Text> 
      <Text style={{ fontSize: 30 }}>{mult}</Text> 
    </View>
  )
}

export default Child
