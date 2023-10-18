import { StyleSheet } from 'react-native';

// assets
import { COLORS } from '../../assets/styles/imports/variables';
import { FONT_REGULAR, FONT_SIZE_16, FONT_SIZE_24, FONT_SIZE_12, FONT_SIZE_14 } from '../../assets/styles/imports/typography';


export const STYLE = StyleSheet.create({
  label: {
    fontFamily: FONT_REGULAR,
    fontWeight: '800',
    textAlign: 'center',
    letterSpacing: 0.5,
  },
})