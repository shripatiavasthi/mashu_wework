import React, {Component} from 'react';

import {Button, Colors} from 'react-native-paper';

// styles
import {
  FONT_SIZE_16,
  FONT_SIZE_18,
  FONT_SIZE_20,
} from '../../assets/styles/imports/typography';
import {STYLE} from './style';
import {COLORS} from '../../assets/styles/imports/variables';

const Btn = props => {
  const fontSize = size => {
    switch (size) {
      case 'default':
        return FONT_SIZE_20;
      case 'medium':
        return FONT_SIZE_18;
      case 'small':
        return FONT_SIZE_16;
    }
  };
  const heightSize = size => {
    switch (size) {
      case 'default':
        return 56;
      case 'medium':
        return 44;
      case 'small':
        return 32;
    }
  };

  const contentSize = size => {
    switch (size) {
      case 'default':
        return [{marginRight: -6, marginLeft: -12}];
      case 'medium':
        return [{marginHorizontal: -12, marginVertical: 2}];
      case 'small':
        return [{marginHorizontal: -12, marginVertical: -2}];
    }
  };

  return (
    <Button
      mode={props.mode}
      color={props.disabled ? COLORS.primaryColor : props.color}
      size={props.size}
      theme={{roundness: 26}}
      contentStyle={[
        {height: heightSize(props.size), opacity: props.disabled ? 0.5 : 1},
        props.contentStyle,
        contentSize(props.size),
      ]}
      labelStyle={[
        STYLE.label,
        {
          fontSize: fontSize(props.size),
          color: props.disabled ? COLORS.primaryColor : props.labelColor,
        },
        props.lablestyle,
      ]}
      uppercase={props.uppercase}
      icon={() => props.icon != undefined && props.icon}
      onPress={props.onPress}
      loading={props.loading}
      disabled={props.disabled}
      style={{
        ...props.style,
        ...(props.mode == 'outlined' && {
          borderColor: props.disabled ? COLORS.borderColor : props.color,
          borderWidth: 1,
        }),
      }}>
      {props.label}
    </Button>
  );
};

export default Btn;
