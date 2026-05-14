import { View, Text, Button,StyleSheet,  TouchableHighlight, TouchableOpacity } from 'react-native'
import React from 'react'

const StyleWithButton = () => {
  return (
    <View>
      <Button title="Press me" color={'pink'}></Button>
     
      {/* in button we can onlu use small porp to chnage like color etc we canot style button, we can style button but if we want to 
      make button stylis and midern react native has given two component TouchableOpacity and TouchableHighlight to syytyle the button  */}

      <TouchableOpacity style={styles.button} activeOpacity={0.5}> 

         {/* aba opcaity milauna lai hamile activeOpacity ma acrtive transparent garne ho garna milxa */}
        {/* //this is button but without style it look normal text now to look like buttoon we use style and put init */}

        <Text style={styles.buttonText} > 
            Touchable Opacity</Text> 

        {/* let talk about <TouchableOpacity> </TouchableOpacity> yesma ke hunxa bane aru normal button click garnda kehi hundai
        TouchableOpacity le ke garnxa bane hamile design garare aba hamile click garda click garepaxi exkin trasparent janxa tyo dinxa
        yesle click garepaxi tranparent opacity dinxa */}

        </TouchableOpacity> 

        <TouchableHighlight style={styles.button} 
        underlayColor="red" onPress={() => {
            console.log('Hello')
        }}>
            <Text style={styles.buttonText}>
                Touchable Highlight
            </Text>
        </TouchableHighlight>

        {/* normal TouchableHighlight clcik hudaina yesma onPress lekhnu xa aba ke hunx apress pani hunxa 
        emulator dev tool ma hello pani dekauxa it is also highlight when iclick this button background chage in black and return to normal 
        if you can change backgrounf clor when click we wrote underlayColor="" in up i haveput red now when c;ick backgorunf become red*/}
      
    </View>
  )
}


export default StyleWithButton

const styles = StyleSheet.create({
   button : {
        margin: 20,
        backgroundColor : '#31aa8c',
        padding: 20,
        borderRadius: 25,
        elevation: 5,
    },
    buttonText : {
        color: '#fff',
        fontSize: 20,
        fontWeight: 'bold',
        textAlign: 'center',
    },
})