import { Text } from 'react-native'
import React from 'react'
import { FlatList } from 'react-native'
import { users } from './userContactListScreen'
import ContactItem from '../../components/Contactitem'
import { styles }from './style'

const ContactListscreen = () => {
    const renderItem = ({item}) => <ContactItem name={item.name} email={item.email}/>
  return (

      <FlatList
      data={users}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.list}
      ListHeaderComponent={<Text style={styles.heading}>Contacts</Text>}
      />

  )
}

export default ContactListscreen