import React, {useContext} from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {AuthContext} from '../../../redux/store';

const ProfileHeader = () => {
  const {loginState} = useContext(AuthContext);
  return (
    <View style={styles.container}>
      <Text
        style={
          styles.name
        }>{`${loginState.firstname} ${loginState.lastname}`}</Text>
      <Text style={styles.email}>{loginState.username}</Text>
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
    textTransform: 'capitalize',
  },
  email: {
    fontFamily: 'lato',
    fontSize: 14,
    color: '#414241',
    marginTop: 5,
  },
});

export default ProfileHeader;
