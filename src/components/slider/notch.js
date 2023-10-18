import React, { memo } from 'react';
import { View, Image } from 'react-native';

import { STYLE } from './style';
import { GLOBAL_ICON } from '../../assets/images/global-images';


const Notch = props => {
  return (
    <View/>
    // <Image source={GLOBAL_ICON.fillCircleWhite} style={[STYLE.notchImg]} {...props}/>
  );
};

export default memo(Notch);
