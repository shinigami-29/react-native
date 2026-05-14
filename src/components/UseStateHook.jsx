import { StyleSheet, Text, View, Button } from 'react-native'
import React, { useState } from 'react'

const UseStateHook = () => {
  const [name, setName] = useState('trijwol');
  const updateName = () =>{
    setName('shakyadasd')
  }

  return (
    <View>
      <Text style={{ fontSize: 30}}>UseHook</Text>
      <Text style={{ fontSize: 30}}>Name : {name}</Text>
      {/* <Button title='shakya' onPress={() => setName('shakya')}/> */}
      <Button title='trijwol' onPress={updateName}/>
    </View>
  )
}

export default UseStateHook

const styles = StyleSheet.create({})