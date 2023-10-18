import {StyleSheet} from 'react-native';

// assets
import {COLORS} from '../../../assets/styles/imports/variables';
import {
  FONT_REGULAR,
  FONT_SIZE_16,
  FONT_SIZE_30,
} from '../../../assets/styles/imports/typography';

export const STYLE = StyleSheet.create({
  logoWrap: {
    marginTop: 30,
    alignItems: 'center',
  },
  imageWrap: {
    marginVertical: 12,
    alignItems: 'center',
  },
  image: {
    width: 315,
    height: 200,
    borderRadius: 15,
    resizeMode: 'cover',
  },
  logo: {
    width: 237,
    resizeMode: 'contain',
  },
  titleWrap: {
    marginVertical: 16,
  },
  title: {
    fontSize: FONT_SIZE_30,
    color: COLORS.blackColor,
    fontWeight: '800',
  },
});
