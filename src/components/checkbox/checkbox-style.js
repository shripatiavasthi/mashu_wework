import { StyleSheet } from 'react-native';

// assets
import { COLORS } from '../../assets/styles/imports/variables';
import { FONT_REGULAR, FONT_SIZE_16, FONT_SIZE_24 } from '../../assets/styles/imports/typography';


export const CHECKBOX_STYLE = StyleSheet.create({
  checkBoxWrap: {
    width: 24,
    height: 24,
    borderWidth: 1,
    borderRadius: 4,
    borderColor: COLORS.borderColor,
    backgroundColor: COLORS.whiteColor,
    alignItems: "center",
    justifyContent: "center",
    // overflow: "hidden"
  },
  checkBoxWrapActive: {
    borderColor: COLORS.primaryColor,
  },
  listItemWrap: {
    borderRadius: 6,
    overflow: "hidden",
  },
  list: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    overflow: "hidden",
    // marginBottom: 15
  },
  listActive: {
    // backgroundColor: COLORS.greenColor
  },
  listTitle: {
    color: COLORS.blackColor,
    fontFamily: FONT_REGULAR,
    fontWeight: '700',
    fontSize: FONT_SIZE_16,
    marginLeft: 8
  },
  listTitleActive: {
    color: COLORS.blackColor,
  },
  listLeftItem: {
    alignItems: "center",
    justifyContent: "center"
  }
})