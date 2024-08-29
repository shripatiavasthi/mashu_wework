import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

const ProfileHeader = ({name, email}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.email}>{email}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#F7F9F9',
    alignItems: 'flex-start',
    lineHeight: 10,
  },
  name: {
    fontSize: 20,
    fontFamily: 'lato',
    color: '#414241',
    fontWeight: '900',
  },
  email: {
    fontFamily: 'lato',
    fontSize: 14,
    color: '#414241',
  },
});

export default ProfileHeader;
