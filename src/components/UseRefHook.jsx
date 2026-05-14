import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native'
import React, { useRef } from 'react'

// hami kunai component lai directly target, jatai styling change garne , manipulate ki rerender na ho so we use UseRefHook()

const UseRefHook = () => {
  const myRef = useRef(); // this is called instance maile myRef lakeko xu taslai instance banxa, it said malai yo instance ko copy banaideu
  // maile myRef use garera kunai pani element lau traget garna sakxu
  handleRef = () =>{
    myRef.current.setNativeProps({ //myRef.cuurrent baneko ku chai myRef le target garekoxa ani SetNativeProps le chai chnage garna help garnxa
      // maile ke garne bane maile submit button click gare bane placholder ma trijwol banera auxa maile trijol type garna parena
      text: 'trijwol',
      style: {color: 'red', backgroundColor: 'green'} //aba maiole style diye ke gare bane jaba ma sumbit click garxu placher ma trijwol auxa tesko
      // text color red hunxa and backgroundColor blue hunxa
    })
  }
  return (
    <View style={styles.container}>
      <TextInput 
      ref={myRef}
      style={styles.input}
      placeholder='Enter Your Text'
      placeholderTextColor="black"
      />
      <TouchableOpacity style={styles.button}
      onPress={handleRef}>
        <Text style={styles.buttonText}>Sumbmit</Text>
      </TouchableOpacity>
    </View>
  )
}

export default UseRefHook

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f0f0f0',
        padding: 20,
    },
    input: {
        width: '100%',
        height: 50,
        backgroundColor: '#fff',
        borderRadius: 10,
        paddingHorizontal: 15,
        fontSize: 16,
        borderWidth: 1,
        borderColor: '#ccc',
        marginBottom: 20,
    },
    button: {
        width: '100%',
        height: 50,
        backgroundColor: '#007Bff',
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});