import { View, Text, Pressable, StyleSheet } from 'react-native'
import React from 'react'

// PressableComponent CONTAIN onPress, onPressIn, onPressOut, onLongPress
const PressableComponent = () => {
  const handlePress = () => {
    console.log('On Press')
  }
  const handlePressIn = () => {
    console.log('Press In')
  }
  const handlePressOut = () => {
    console.log('Press Out')
  }
  const handleLongPress = () => {
    console.log('Press Long')
  }
  return (
    <View style={styles.container}> 

      <Pressable 
      style={styles.button}
      // onPress={handlePress}
      onPressIn={handlePressIn}   //onPressIn le ke garxa bane hami button press garyo and press in dekhauxa
      onPressOut={handlePressOut} //onPressOut le ke garxa bane hami button press gare paxi press gareko button xodyo bane press out dekhauxa
      onLongPress={handleLongPress}
      delayLongPress={5000}
      // hamile click garera click long press garirakyo bane press long dekhauxa
      // yo longpress ma 500ms ma call dekhauxa, if we can change yes we can change to chnage we put delayLongPress={}
      // onPress and onLongPress cannot work both they have to put one they work one if we put both it gete rror
      >
        <Text style={styles.buttonText}>Press</Text>
      </Pressable>
    </View>
  )
}

export default PressableComponent

const styles = StyleSheet.create({
    container: {
        flex : 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
    },
    button: {
        padding: 10,
        borderRadius: 5,
        backgroundColor: '#af1368',
    },
    buttonText: {
        fontSize: 18,
        color: '#fff',
    },
});