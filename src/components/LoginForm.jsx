import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import react, { useState } from 'react'
import { TextInput } from 'react-native';

const LoginForm = () => {
    const [email, setEmail]= useState('');
    const [password, setPassword]= useState('');
    const handleLogin = () => {
        console.log('Email: ', email);
        console.log('Password: ', password); //yesle ke garxa bae email je pani xa tyo show gardau

        //aba maila input value haru lai blank garna paryo bane ma yo lekne
        setEmail('');
        setPassword('');
        // yo state ko value haru empty hunxa tara input ko empty huna lai hami le tara text input ma value={email yo lekexu}
    }
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Login</Text>

      <TextInput 
      style={styles.input}
      placeholder='Email' 
      value={email} 
    onChangeText={setEmail}
    keyboardType='email-address'
    autoCapitalize='none'
    placeholderTextColor='#999'
    />

    <TextInput 
    style={styles.input}
    placeholder='Password'
    value={password}
    onChangeText={setPassword}
    placeholderTextColor='#999'
    secureTextEntry //this help to hide password word
     /> 
    {/* aba hami buttommn banauxau tara button ko satha hami TouchableOpacity yo use garxau kina ki button hami le style garnamildaina so 
    hami le TouchableOpacity yo use garxau yesma hami le style garna sakxau it help to customize */}
    <TouchableOpacity onPress={handleLogin}
    style={styles.button}>
        <Text style={styles.buttonText}>Login</Text>
    </TouchableOpacity>
    </View>
  )
}

const styles =StyleSheet.create({
    container: {
        justifyContent: 'center',
        paddingHorizontal: 20,
        paddingTop: 40,
        backgroundColor: '#f0f0f0'
    },
     heading: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 30,
        textAlign: 'center',
        color: '#333',
    },
     input: {
        height: 50,
        borderColor: '#ccc',
        borderWidth: 1,
        marginBottom: 20,
        paddingHorizontal: 15,
        borderRadius: 10,
        backgroundColor: '#fff',
        fontSize: 16,
        color: '#333',
    },
        button : {
        backgroundColor: '#6200EE',
        paddingVertical: 15,
        borderRadius: 10,
        alignItems: 'center',
    },
    buttonText : {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
})
export default LoginForm
