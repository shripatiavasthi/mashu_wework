import React, {memo} from 'react';
import {Image, useWindowDimensions} from 'react-native';

// styles
import {STYLE} from './style';

// images
import {GLOBAL_IMAGES} from '../../assets/images/global-images';

const Rail = () => {
  const {width} = useWindowDimensions();

  return (
    <Image
      source={GLOBAL_IMAGES.rangeRail}
      style={[STYLE.railImg, {width: width + 3}]}
    />
  );
};

export default memo(Rail);
