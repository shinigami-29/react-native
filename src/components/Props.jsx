import { StyleSheet, Text, View, Button } from 'react-native'
import React, { useState } from 'react'
import Child from './Child'

const Props = () => {
    const [count, setCount] = useState(0);
    const [mult, setMult] = useState(5);
  return (
    <View>
      <Text style={{ fontSize: 30 }}>Props</Text>
      <Button title='count' onPress={() => setCount(count + 1)}/>
      <Button title='mult' onPress={() => setMult(mult * 5)}/>
      <Child data={count} mult={mult}/>
    </View>
  )
}

export default Props
