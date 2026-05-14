import { View, Text, Button } from 'react-native'
import React, { Component } from 'react'

class SecondClass extends Component {
    constructor (){  // constructor is special method , componnent render hunna agadi firsr reender baneko constructor call hunxa
        super();  // super method is super() calls Component's constructor (the parent class)
         //This is REQUIRED before using 'this' in a class that extends another class
        // Without super(), you'll get: "Must call super constructor before accessing 'this'"
        // // After super(), we can now use 'this'
        this.state = {   
        // this.state initializes the component's local state
            myName: "trijwol",
        }
    }
    updateName = () => { // we make like this type of fucntion use we call method that we called "this"
        this.setState({myName: 'shakay'})
    }
 render() {
     return (
    <View>
      <Text style={{ fontSize: 30}}> 
        Name: {this.state.myName} Age: {this.props.age}</Text>
      <Button title="Update Name" onPress={this.updateName}/>
    </View>
  )
 }
}

export default SecondClass

// method and funtion deifferncs
// function is independent, function is not link or associated withn anu class and ojetc , to call function we do not need this, claas, object
// methid is type of functopn is made inside object, methid is class by this, class is link with them 