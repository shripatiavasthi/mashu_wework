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
  listWrap: {
    borderWidth: 1,
    borderRadius: 12,
    backgroundColor: COLORS.whiteColor,
    paddingVertical: 12,
    paddingHorizontal: 6,
    // shadowColor: COLORS.shadowColor,
    // shadowOffset: {
    //   width: 1,
    //   height: 1,
    // },
    // shadowOpacity: 0.1,
    // shadowRadius: 3.84,
    // elevation: 5,
    borderColor: COLORS.greyColor,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  listAvtarWrap: {
    width: 50,
  },
  listContentWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '78%',
    marginLeft: 24,
  },
  textRight: {
    textAlign: 'right',
    paddingRight: 10,
  },
  titleWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 10,
  },
  title: {
    fontSize: FONT_SIZE_16,
    color: COLORS.blackColor,
    fontWeight: '700',
    fontFamily: FONT_REGULAR,
  },
  titleBold: {
    fontSize: FONT_SIZE_18,
    fontWeight: '900',
    fontFamily: FONT_REGULAR,
  },
  subTitleReg: {
    fontSize: FONT_SIZE_14,
    color: COLORS.textColor,
    fontWeight: '600',
    fontFamily: FONT_REGULAR,
  },
  overline: {
    fontSize: FONT_SIZE_12,
    color: COLORS.textColor,
    fontWeight: '400',
    fontFamily: FONT_REGULAR,
  },
});
