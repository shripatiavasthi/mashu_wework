import { StyleSheet } from 'react-native';

import { COLORS } from '../../assets/styles/imports/variables';
import { FONT_SIZE_16, FONT_SIZE_14 } from '../../assets/styles/imports/typography';

export const STYLE = StyleSheet.create({
  sliderWrap: {
    position: "relative",
    marginTop: -24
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
    top: -24,
  },
  labelText: {
    fontSize: FONT_SIZE_16,
    color: COLORS.textColor,
    fontWeight: "700",
  },
  notchImg: {
    width: 20, 
    height: 20, 
    resizeMode: 'cover',
  },
  railImg: {
    height: 70, 
    marginLeft: -24, 
    resizeMode:"stretch"
  },
  sliderTextWrap: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 4,
    // position: "absolute",
    // width: "100%",
    // zIndex: 0
  },
  sliderSubTextText: {
    fontSize: FONT_SIZE_14,
    color: COLORS.textColor,
    textTransform: 'uppercase'
  }
});