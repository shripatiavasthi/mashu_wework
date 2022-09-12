import React, { memo } from 'react';
import { View, StyleSheet } from 'react-native';
import { COLORS } from '../../assets/styles/imports/variables';

const THUMB_RADIUS = 17;

const Thumb = () => {
  return (
    <View style={styles.root}/>
  );
};

const styles = StyleSheet.create({
  root: {
    width: THUMB_RADIUS * 2,
    height: THUMB_RADIUS * 2,
    borderRadius: THUMB_RADIUS,
    borderWidth: 2,
    borderColor: COLORS.whiteColor,
    backgroundColor: COLORS.greyColor,
    top: -11
  },
});

export default memo(Thumb);