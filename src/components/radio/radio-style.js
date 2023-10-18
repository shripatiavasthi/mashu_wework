import { StyleSheet } from 'react-native';

// assets
import { COLORS } from '../../assets/styles/imports/variables';
import { FONT_REGULAR, FONT_SIZE_16 } from '../../assets/styles/imports/typography';


export const RADIO_STYLE = StyleSheet.create({
  radioBoxWrap: {
    width: 24,
    height: 24,
    borderWidth: 1,
    borderRadius: 50,
    borderColor: COLORS.borderColor,
    backgroundColor: COLORS.whiteColor,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden"
  },
  radioWrapActive: {
    borderWidth: 1,
    borderColor: COLORS.greenColor,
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
    // backgroundColor: COLORS.primaryColor
  },
  listTitle: {
    color: COLORS.textColor,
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