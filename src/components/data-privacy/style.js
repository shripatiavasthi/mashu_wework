import {StyleSheet, Dimensions, PixelRatio} from 'react-native';

// styles
import {COLORS} from '../../assets/styles/imports/variables';
import {
  FONT_REGULAR,
  FONT_SIZE_12,
  FONT_SIZE_14,
  FONT_SIZE_16,
  FONT_SIZE_18,
  FONT_SIZE_20,
  FONT_SIZE_24,
  FONT_SIZE_30,
} from '../../assets/styles/imports/typography';

export const STYLE = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
  },
  safeAreaView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnWrap: {
    marginVertical: 16,
    paddingHorizontal: 20,
  },
  titleWrap: {
    marginVertical: 16,
  },
  titleWelcomeWrap: {
    display: 'flex',
    flexDirection: 'row',
    marginBottom: 4,
  },
  titleInfo: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    fontSize: FONT_SIZE_24,
    color: COLORS.blackColor,
    fontWeight: '800',
    textTransform: 'capitalize',
  },
  titleLight: {
    fontSize: FONT_SIZE_18,
    color: COLORS.textColor,
    fontWeight: '400',
  },
});
