import {StyleSheet, Dimensions, PixelRatio} from 'react-native';

// styles
import {COLORS} from './variables';
import {
  FONT_REGULAR,
  FONT_SIZE_12,
  FONT_SIZE_14,
  FONT_SIZE_16,
  FONT_SIZE_18,
  FONT_SIZE_20,
  FONT_SIZE_24,
} from './typography';

export const FORM_STYLE = StyleSheet.create({
  formWrap: {

  },
  formRow: {
    marginBottom: 20
  },
  btnWrap: {
    marginTop: 48
  },
  inputText: {
    backgroundColor: COLORS.whiteColor,
    color: COLORS.blackColor,
    borderRadius: 16,
    fontFamily:'lato'
  },
  footerBtnWrap: {
    marginBottom:10
  }
});
