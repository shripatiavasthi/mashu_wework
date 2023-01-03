import {StyleSheet} from 'react-native';

import {COLORS} from '../../assets/styles/imports/variables';
import {
  FONT_SIZE_16,
  FONT_SIZE_14,
} from '../../assets/styles/imports/typography';

export const STYLE = StyleSheet.create({
  sliderWrap: {
    position: 'relative',
    // marginTop: -24,
    marginTop: 8,
  },
  slider: {
    // zIndex: 1
  },
  labelWrap: {
    alignItems: 'center',
    padding: 8,
    backgroundColor: COLORS.whiteColor,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: COLORS.borderColor,
    paddingHorizontal: 10,
    shadowColor: COLORS.blackColor,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 3.84,
    elevation: 2,
    minWidth: 40,
    top: -16,
  },
  sliderLabelText: {
    width: 24,
    textAlign: 'center',
  },
  labelText: {
    fontSize: FONT_SIZE_16,
    color: COLORS.textColor,
    fontWeight: '700',
  },
  sliderTextDetails: {
    flex: 1,
    marginTop: 6,
  },
  sliderSubTextLeft: {
    left: -14,
  },
  sliderSubTextRight: {
    right: -14,
    textAlign: 'right',
  },
  thumbImg: {
    width: 44,
    height: 44,
    top: -6,
    resizeMode: 'contain',
  },
  notchImg: {
    width: 20,
    height: 20,
    resizeMode: 'cover',
  },
  railImg: {
    height: 90,
    marginLeft: -43,
    resizeMode: 'stretch',
  },
  sliderTextWrap: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingTop: 16,
    // position: "absolute",
    // width: "100%",
    // zIndex: 0
  },
  sliderSubTextText: {
    fontSize: FONT_SIZE_14,
    color: COLORS.textColor,
    textTransform: 'uppercase',
    width: '100%',
  },
});
