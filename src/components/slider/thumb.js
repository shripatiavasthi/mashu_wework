import React, {memo} from 'react';
import {View, StyleSheet, Image} from 'react-native';

import {STYLE} from './style';
import {COLORS} from '../../assets/styles/imports/variables';

import {GLOBAL_IMAGES} from '../../assets/images/global-images';

const THUMB_RADIUS = 17;

const Thumb = props => {
  return (
    // <View style={styles.root}/>
    <Image source={GLOBAL_IMAGES.thumb} style={[STYLE.thumbImg]} {...props} />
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
    top: -11,
  },
});

export default memo(Thumb);
