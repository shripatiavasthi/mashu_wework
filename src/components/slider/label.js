import React, { memo } from 'react';
import { View, Text, StyleSheet } from 'react-native';

// styles
import { STYLE } from './style'

const Label = ({ text, ...restProps }) => {
  return (
    <View style={[STYLE.labelWrap]} {...restProps}>
      <Text style={[STYLE.labelText]}>{text}</Text>
    </View>
  );
};

export default memo(Label);