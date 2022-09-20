import {View, ActivityIndicator} from 'react-native';
import React from 'react';

// styles
import {LOADER_STYLE} from './loader-style';
import {COLORS} from '../../assets/styles/imports/variables';

const Loader = () => {
  return (
    <View style={[LOADER_STYLE.container, {height: 250}]}>
      <ActivityIndicator color={COLORS.primaryColor} size="large" />
    </View>
  );
};

export default Loader;
