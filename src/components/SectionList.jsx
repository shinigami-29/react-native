import { SectionList, StyleSheet, Text, View } from 'react-native'
import React from 'react'

const listItems =[
    {
        title: "Games",
        // hami le listitems banako aba yesko bitra data: [{id: 1, name: "Csgo"}] yestyo lai nested array banxa, bane ko matlab main array ko bitra 
        // arko array xa bane nested array banze
        data: [
            {id: 1, name: "CSgo"},
            {id: 2, name: "Mario"},
            {id: 3, name: "Dota"},
            {id: 4, name: "CallofDuty"},
            {id: 5, name: "Chess"},

        ],
    },
    {
        title: 'Vegetables',
        data: [
            {id: 1, name: "Carrot" },
            {id: 2, name: "Spinach" },
            {id: 3, name: "Potato" },
            {id: 4, name: "Tomato" },
            {id: 5, name: "Ladyfinger" },
        ]
    }
]
const SectionListScreen = () => {
   const renderItem =({ item }) => (
    <View style={styles.item}>
        <Text style={styles.title}>{item.name}</Text>
        {/* in text why wrtie item.name is item is pass from paramnetr {(item)} and name is from array name: 'Tomato'
        {item.name mean to show all name insid eof array that up from listItem} */}
    </View>
   )  // yesma euta object parameter pass garxe jastai maile leke item and 
   // arrow => lekera tespaxi hami () yo garxau yesma kahile pani {} yo na lekne kina ki {} yesma lekyo bane hamile return () leknu parxa
    // () uaing this we do not need to use return() 

    const renderSectionHeader = ({section}) => (
        <View style={styles.header}>
            <Text style={styles.headerTitle}>{section.title}</Text>
        </View>
    ) 
  return (
    <View style={styles.container}>
      <SectionList 
    //   props for section list 
    //1. section = in this inside in come data array
      sections={listItems}
    //   2. renderItem in this it pass function it tell what item is for it is better to make fuction rather than writing inside renderItem
    renderItem={renderItem}
    //   3. renderSectionHeader it is use to show title or header of item eg i have writre title: 'game' in up 
    renderSectionHeader={renderSectionHeader}
    // 4 keyExtractor it pass unqie dat from array it is id: '1' like this , by passing thi sit tell to render the item fro the unoque id
    keyExtractor={(item) => item.id}
      />
    </View>
  )
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#f0f0f0',
        paddingTop: 15,
    },
    item: {
        backgroundColor: '#add8e6',
        padding: 10,
        marginVertical: 5,
        borderRadius: 5,
    },
    title: {
        fontSize: 18,
    },
    header: {
        backgroundColor: '#90ee90',
        padding: 10,
        borderRadius: 5,
        marginVertical: 5
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold'
    }

})

export default SectionListScreen

