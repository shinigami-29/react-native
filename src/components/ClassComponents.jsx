import { View, Text } from 'react-native'
import React, { Component } from 'react'
import SecondClass from "./SecondClass"

class ClassComponents extends Component { //extends Component means "borrow all React powers" mean classcomponent lai inherit componenet dine ho
    // component parent class and ClassComponents child lass
    // this we cannot use rutern directly we use render then rerturn
    render () {
        const age = 22;
      return(
        <View>
           <Text style={{fontSize: 30}}>Class Component</Text>
           <SecondClass age={age}/>
        </View>
      )
    }
}

export default ClassComponents