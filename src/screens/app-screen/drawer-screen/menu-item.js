import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
const MenuItem = ({Lefticon, title, onPress, color}) => {
  return (
    <TouchableOpacity onPress={onPress} style={styles.container}>
      <View style={styles.iconContainer}>{Lefticon}</View>
      <Text style={[styles.title, {color: color || '#414241'}]}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 16,
    alignItems: 'center',
  },
  iconContainer: {
    marginRight: 16,
  },
  title: {
    fontFamily: 'lato',
    fontSize: 16,
    paddingVertical:3
  },
});

export default MenuItem;
