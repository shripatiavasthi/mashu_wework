import {StyleSheet, Dimensions, PixelRatio} from 'react-native';
import {
  FONT_SIZE_12,
  FONT_SIZE_14,
  FONT_SIZE_16,
  FONT_SIZE_18,
  FONT_SIZE_20,
  FONT_SIZE_22,
} from './imports/typography';

// styles
import {COLORS} from './imports/variables';

export const GLOBAL_STYLE = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    // marginVertical: 20,
  },
  divider: {
    borderBottomColor: COLORS.borderColor,
    borderBottomWidth: 1,
    paddingBottom: 16,
    marginBottom: 16,
  },
  safeAreaView: {
    flex: 1,
  },
  bgColor: {
    backgroundColor: COLORS.lightGreyColor,
  },
  titleWrap: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
  },
  titleIconWrap: {
    justifyContent: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    width: '70%',
    paddingRight: 20,
  },

  subtitle1: {
    fontSize: FONT_SIZE_22,
  },
  subtitle2: {
    fontSize: FONT_SIZE_20,
  },
  subtitle2: {
    fontSize: FONT_SIZE_18,
  },
  caption: {
    fontSize: FONT_SIZE_16,
  },
  overline: {
    fontSize: FONT_SIZE_14,
  },
  overline1: {
    fontSize: FONT_SIZE_12,
  },

  scrollDownBtnWrap: {
    position: 'absolute',
    bottom: 100,
  },
});
