import {StyleSheet} from 'react-native';

// assets
import {COLORS} from '../../assets/styles/imports/variables';
import {
  FONT_SIZE_12,
  FONT_REGULAR,
  FONT_SIZE_10,
  FONT_SIZE_18,
  FONT_SIZE_16,
  FONT_SIZE_14,
} from '../../assets/styles/imports/typography';

export const STYLE = StyleSheet.create({
  cardWrap: {
    backgroundColor: COLORS.whiteColor,
    shadowColor: COLORS.shadowColor,
    shadowOffset: {
      width: 1,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
    borderRadius: 16,
  }
});
