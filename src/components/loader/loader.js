import {View, ActivityIndicator, Text} from 'react-native';
import React from 'react';

// styles
import {LOADER_STYLE} from './loader-style';
import {COLORS} from '../../assets/styles/imports/variables';

const Loader = props => {
  console.log(props.text, 'PROPS_TEXT');
  return (
    <View
      style={[
        LOADER_STYLE.container,
        {height: 250},
        props.isOverlay && LOADER_STYLE.overlay,
      ]}>
      <View style={[props.isOverlay && LOADER_STYLE.loaderWrap]}>
        <ActivityIndicator color={COLORS.primaryColor} size="large" />
        <Text style={[LOADER_STYLE.loadingText]}>
          {props?.text === undefined ? 'Loading..' : props.text}
        </Text>
      </View>
    </View>
  );
};

export default Loader;
