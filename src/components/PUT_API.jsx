import { View, Text, TextInput, Button, Alert } from 'react-native';
import React, { useState } from 'react';
import axios from 'axios';

const PUT_API = () => {
    const [formData, setFormData] = useState({ id: '', name: '', email : ''});
    const handleInput = (field, value) => {
        setFormData({...formData, [field] : value});
    };
    const handleUpdate = async () => {
    try {
        const response = await axios.put(`http:10.0.2.2:3000/users/${formData.id}`, {
            name : formData.name,
            email: formData.email,
        });
        Alert.alert('Success', 'Data updated successfully');
        console.log(response.data);
        setFormData({ id: '', name: '', email : ''});
    } catch (error) {
        Alert.alert('Error', 'Failed to update data');
    }
    };
  return (
    <View>
      <Text style={{ textAlign: 'center', fontSize: 30, marginBottom: 10}}>PUT_API</Text>
      <TextInput
        placeholder="Enter ID"
        value={formData.id}
        onChangeText={(value) => handleInput('id', value)}
      />
      <TextInput
        placeholder="Enter Name"
        value={formData.name}
        onChangeText={(value) => handleInput('name', value)}
      />
      <TextInput
        placeholder="Enter Email"
        value={formData.email}
        onChangeText={(value) => handleInput('email', value)}
      />
      <Button title="Update" onPress={handleUpdate} />
    </View>
  );
};

export default PUT_API;

// aba ke garne json ko data hera ani application kun change garne ho gara 
// eg maile id 2 ko gare id 2 ma arkai thiyo maile applicagtion/emulator ma id choose gare 2 , 
// arkai name leke boucha email pani arkai lekhe ani submit gare paxi mero data ma id 2 ko datat haru change bayo id 2 ma arko thiyo aba 
// name: Boucha , email: Bouch@gmail.com bayo