import React, { Component } from 'react';

import { View, Title, TextInput, configureFonts, DefaultTheme, DarkTheme, } from 'react-native-paper';


import { COLORS } from '../imports/variables';
import { FONT_REGULAR } from '../imports/typography';

const fontConfig = {
    default: {
      regular: {
        fontFamily: "lato",
        fontWeight: 'normal',
        fontSize: 14, // <-- Try using this but not work
      },
    },
};

const inputTheme = {
    roundness: 8,
    colors: {
        primary: COLORS.primaryColor,
        placeholder: COLORS.textColor,
        error: COLORS.erroRedColor,
        text: COLORS.blackColor,
        underlineColor:'red',
    },
    fonts: configureFonts(fontConfig),
};

export default {
  inputTheme
}
