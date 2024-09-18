import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import RightIcon from '../../../assets/images/imports/icons/menu-right-icon.svg';
const MenuItem = ({Lefticon, title, onPress, color, isBorder, isRightIcon}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.container, isBorder ? styles.topBorder : null]}>
      <View style={{flexDirection: 'row', alignItems:"center"}}>
        <View style={styles.iconContainer}>{Lefticon}</View>
        <Text style={[styles.title, {color: color || '#414241'}]}>{title}</Text>
      </View>
      {isRightIcon && <RightIcon width={10} height={10} />}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
    alignItems: 'center',
  },
  iconContainer: {
    marginRight: 16,
  },
  title: {
    fontFamily: 'lato',
    fontSize: 16,
    paddingVertical: 8,
  },

  topBorder: {
    borderTopWidth: 0.5,
    borderTopColor: '#D3D3D3',
  },
});

export default MenuItem;
