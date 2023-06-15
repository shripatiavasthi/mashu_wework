import {StyleSheet, Text, View} from 'react-native';

// styles
import {COLORS} from '../../assets/styles/imports/variables';
import {
  FONT_REGULAR,
  FONT_SIZE_14,
} from '../../assets/styles/imports/typography';

export const LOADER_STYLE = StyleSheet.create({
  container: {
    backgroundColor: COLORS.lightGreyColor,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: FONT_SIZE_14,
    fontFamily: FONT_REGULAR,
    color: COLORS.textColor,
    marginTop: 10,
  },
});
