import { View, Text, Button } from 'react-native'
import React, { useEffect, useState } from 'react'

// this UseEffectHook for mounting phase
const UseEffectHook = () => {
  const [count, setCount] = useState(1)
  useEffect( () => {
    console.log('API Calling')
  }, []) 
  //useEffect work by call back function which is use indie useEffect(), function ko bitra fiunction as parameter pass garxa teslai
  // call back funcition baxa maile useEffect() ko bitra leko haru lai nai call back functiin banxa () => {}
    // EMPTY array [] — runs ONLY ONCE on first render (mount)
    // [] yo harena bane kasti hamile buttom click garxau teti nai console.log('API Calling') yo auxa tara [] yo harepaxi first time dekauxa
    // ani jasti click garda auxada tyo first time paxi tei render hunxa
  return (
    <View>
      <Text style={{ fontSize: 30}}>UseEffectHook</Text>
      <Text style={{ fontSize: 30}}>Count: {count}</Text>
      <Button title="Counter" onPress={() => setCount(count + 1)}/>
    </View>
  )
}

export default UseEffectHook