import { View, Text, Button } from 'react-native'
import React, { useState } from 'react'
import My from './My'

const HideShowShuffle = () => {
    const [status, setStatus] = useState(true)
  return (
    <View>
      <Text style={{ fontSize: 20, marginBottom: 20}}>
        HideShowShuffle</Text>
        {
            status ? <My /> : null // if status is true show what in <My /> if is not true show null of nothing
        }
        <Button title="Hide" onPress={() => setStatus(false)}/> 
            {/* //it hide beacuse flase mean to hide */}

        <Button title="Show" onPress={() => setStatus(true)}/>
            {/* show bweoza it is true */}

        <Button title="Toggle" onPress={() => setStatus(!status)}/>
            {/* toogle we put !status becoa ! mean oppsite if is true it became false and if it is flase it become true */}
    </View>
  )
}

export default HideShowShuffle