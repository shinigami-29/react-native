// in this natve all thing is js so even when we make file'
// for style normlay we write style.css but in native we write style.jsx

import { StyleSheet } from "react-native"

const styles = StyleSheet.create({
    text: {
        fontSize: 20,
        marginVertical: 20,
        padding: 10,
        color: 'blue',
        backgroundColor: 'red',
        textAlign: 'center',
        borderRadius: 20,
        borderColor: 'aqua',
        borderWidth: 4
        // in borderColor it does not show until u put borderWidth
        // in this marginvertical mean top and bottom
    },

})

export default styles