import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import styles from '../style/style'

const Styling = () => {
  return (
    <View>
        {/* in inline styling u  style insde the text , view but  cause problem to write again and again */}
      <Text style={{ fontSize: 30, backgroundColor: 'pink', color: 'blue' }}> Inline Styling</Text>

      {/* in internal yo make this in same file but like making function fot style and 
      we use react native component called StyleSheet and making this outise or end of view container
      and we write this code to call sthle const styles = StyleSheet.create({}) */}
      <Text style={style.text}> Internal Styling</Text>

      {/* in mean make folder and file for style and imprt to this file */}
      <Text style={styles.text}> external Styling</Text>

    </View>
  )
}

const style = StyleSheet.create({
    text: {
        fontSize: 20,
        marginVertical: 20,
        padding: 10,
        color: 'green',
        backgroundColor: 'aqua',
        textAlign: 'center',
        borderRadius: 20,
        borderColor: 'blue',
        borderWidth: 4
        // in borderColor it does not show until u put borderWidth
        // in this marginvertical mean top and bottom
    },

})

export default Styling

