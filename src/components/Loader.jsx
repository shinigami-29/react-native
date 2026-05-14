import { View, ActivityIndicator, TouchableOpacity, Text, StyleSheet } from 'react-native'
import React, { useState } from 'react'

const Loader = () => {
    const [loading, setLoading] = useState(false);
    const toggleLoader = () => {
        setLoading(!loading);
    }
  return (
    <View style={styles.container}>

      {/* <ActivityIndicator size={100} color='blue'/> */}
      {/* to make loader we use <ActivityIndicator/> hami lai laoder banaune hi bane yesma banune */}

    <TouchableOpacity style={styles.button} onPress={toggleLoader}> 
        <Text style={styles.buttonText}>{loading ? 'Hide loader' : 'show loader'}</Text>
        {/* if loader is true text will shoe hide loader if loader is false then text will show show loader */}
    </TouchableOpacity>
    {
        loading && (
            <View style={styles.loaderContainer}>
             <ActivityIndicator size={'large'} color='blue'/>
             
            <Text style={styles.loadingText}>Loading....</Text>
            </View>
        )
    }
    </View>
  )
}

export default Loader

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f0f0f0',
    },
    button : {
        paddingVertical: 12,
        paddingHorizontal: 20,
        backgroundColor: '#4CAF50',
        borderRadius: 10,
        marginBottom: 20,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '700',
    },
    loaderContainer: {
        width: 120,
        height: 120,
        backgroundColor: '#fff',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        elevation: 5,
    },
    loadingText: {
        marginTop: 10,
        fontSize: 16,
        color: '#4CAF50',
        fontWeight: '600',
    },
});