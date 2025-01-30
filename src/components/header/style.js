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
  headerWrap: {
    backgroundColor: COLORS.whiteColor,
    height: 64,
    borderBottomColor: COLORS.greyColor,
    borderBottomWidth: 1,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  navHeaderWrap: {
    backgroundColor: COLORS.primaryColor,
  },
  headerLogoWrap: {
    alignItems: 'center',
    justifyContent: 'center',

  },
  headerLogo: {
    width: 130,
    height: '100%',
    resizeMode: 'contain',
  },
  headerActionWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginRight: -12,
  },
  notifyBtnWrap: {
    alignItems: 'center',
    marginLeft: 2,
  },
  notifyBtnText: {
    fontSize: FONT_SIZE_10,
    fontFamily: FONT_REGULAR,
    color: COLORS.textColor,
    marginTop: -10,
  },
  dataUseBtnText: {
    fontSize: FONT_SIZE_10,
    fontFamily: FONT_REGULAR,
    color: COLORS.textColor,
    marginTop: -10,
  },
  logoutBtnWrap: {
    alignItems: 'center',
    marginLeft: -6,
  },
  notifyCountWrap: {
    position: 'absolute',
    right: 16,
    top: 15,
    width: 11,
    height: 11,
    backgroundColor: COLORS.redColor,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    paddingLeft: 2,
  },
  notifyCount: {
    color: COLORS.whiteColor,
    fontSize: FONT_SIZE_10,
    lineHeight: FONT_SIZE_14,
    fontFamily: FONT_REGULAR,
  },
  dataUseBtnWrap: {
    alignItems: 'center',
    marginLeft: 2,
  },
  haeaderBackWrap: {
    marginLeft: -12,
    flexDirection: 'row',
    alignItems: 'center',
    minWidth: '60%',
    maxWidth: '88%',
  },
  haeaderBackWrapCover: {
    maxWidth: '100%',
  },
  headerTextWrap: {
    width: '85%',
  },
  headerText: {
    color: COLORS.whiteColor,
    fontSize: FONT_SIZE_18,
    fontFamily: FONT_REGULAR,
    fontWeight: '700',
  },
  btn: {
    width: 40,
    height: 40,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
