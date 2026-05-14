import { StyleSheet, Text, View, FlatList } from 'react-native'
import React from 'react'

const data = [
  { id: 1, title: 'Item1' },
  { id: 2, title: 'Item2' },
  { id: 3, title: 'Item3' },
  { id: 4, title: 'Item4' },
  { id: 5, title: 'Item5' },
  { id: 6, title: 'Item6' },
  { id: 7, title: 'Item7' },
  { id: 8, title: 'Item8' },
  { id: 9, title: 'Item9' },
  { id: 10, title: 'Item10' },
  { id: 11, title: 'Item11' },
]

const FlatListExample = () => {

  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <Text style={styles.title}>{item.title}</Text>
    </View>
  )

  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={styles.list}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'blue',
    padding: 20,
  },
  list: {
    marginVertical: 20,
    paddingHorizontal: 20
  },
  item: {
    backgroundColor: 'skyblue',
    borderWidth: 5,
    borderColor: "black",
    padding: 20,
    marginVertical: 8,
    borderRadius:20,
    shadowColor: "grey",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 2
  },
  title: {
    color: 'darkblue',
    fontsize: 10
  } 
})
export default FlatListExample