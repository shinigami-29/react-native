import { View, Text, TextInput, Button, Alert } from 'react-native'
import React, { useState } from 'react'
import axios from 'axios';

// Post api  mean to add data like from frontend 
const POST_API = () => {
    const [formData, setFormData] = useState({id: '',name: ''
        , email: ''})
         const handleInput = (field, value) => {         //field baneko kun chai change gare id ko field ma ki name ko field etc,  
                                                          //ani value baneko chai id ma value ke haleko, name ma name lp value ke haelko 
            setFormData({...formData, [field] : value });   //... abne ko js ko spred operator ho jasle spred garxa, eg euta thulo box xa tesko bitra tinta sano box xa,
                                                            // aba malai tyo tyo small box ma saman halna paryo le tyo garna lai malai thulo box lai open garera niskanu paryo ho spread baneko yestai ho

    };
    const handleSubmit = async () => {
        try {
            const response = await axios.post('http:10.0.2.2:3000/users', formData) //hamile ke gar thyo yo asios gare paxi promise returen garxa teslai milauna
            Alert.alert('Sucess', 'sucessfully submitted')               // .then () use garthau yesma arko tarika pami xa async and await function
            console.log(response.data)                                  // async and awit le promise lai return bata rokxa
            setFormData({id: '',name: '', email: ''})
        } catch (error) {
            Alert.alert('Error', 'Faild to submit')
        }
    }
  return (
    <View>
      <Text style={{ textAlign: 'center' ,fontSize: 20, marginBottom: 20}}>
        POST_API</Text>
        {/* to make form we use this below */}
      <TextInput 
      placeholder='Enter ID'
      value={formData.id}  //value is used for empty the data le say when submit MyData will be empty also data in field in application will be empty
      onChangeText={(value) => handleInput('id',value)}
      />
      <TextInput 
      placeholder='Enter Name'
      value={formData.name}
      onChangeText={(value) => handleInput('name',value)}
      />
      <TextInput 
      placeholder='Enter Email'
      value={formData.email}
      onChangeText={(value) => handleInput('email',value)}
      />
      <Button title='submit' onPress={handleSubmit}/>
    </View>
  )
}

export default POST_API