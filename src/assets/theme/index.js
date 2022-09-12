import React, { Component } from 'react';

import { configureFonts } from 'react-native-paper';


import { COLORS } from '../styles/imports/variables';
import { FONT_REGULAR } from '../styles/imports/typography';

const fontConfig = {
    default: {
      regular: {
        fontFamily: FONT_REGULAR,
        fontWeight: 'normal',
        fontSize: 16, // <-- Try using this but not work
      },
    },
};

const inputTheme = {
    roundness: 8,
    colors: {
        primary: COLORS.primaryColor,
        placeholder: COLORS.secondaryTextColor,
        error: COLORS.danger
    },
    fonts: configureFonts(fontConfig),
};

export default {
  inputTheme
}
