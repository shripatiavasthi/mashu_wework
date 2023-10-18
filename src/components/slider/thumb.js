import React, {useEffect, memo} from 'react';
import {
  View,
  StyleSheet,
  Image,
  TouchableOpacity,
  TouchableNativeFeedback,
} from 'react-native';

import {STYLE} from './style';
import {COLORS} from '../../assets/styles/imports/variables';

import {GLOBAL_IMAGES} from '../../assets/images/global-images';

const THUMB_RADIUS = 17;

const Thumb = props => {
  useEffect(() => {
    console.log(
      'ThumbComponent Status: ',
      props.status,
      props.status == true ? 'GLOBAL_IMAGES.thumb' : 'GLOBAL_IMAGES.thumb_grey',
    );
  }, []);

  return (
    // <View style={styles.root}/>
    <Image
      source={
        props.status == true ? GLOBAL_IMAGES.thumb : GLOBAL_IMAGES.thumb_grey
      }
      style={[STYLE.thumbImg]}
      {...props}
    />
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
