import {StyleSheet} from 'react-native';

// assets
import {COLORS} from '../../../assets/styles/imports/variables';
import {
  FONT_REGULAR,
  FONT_SIZE_14,
  FONT_SIZE_16,
  FONT_SIZE_20,
} from '../../../assets/styles/imports/typography';

export const STYLE = StyleSheet.create({
  logoWrap: {
    marginTop: 30,
    alignItems: 'center',
  },
  logo: {
    width: 237,
    resizeMode: 'contain',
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
    alignItems: 'center'
  },
  title: {
    fontSize: FONT_SIZE_20,
    color: COLORS.blackColor,
    fontWeight: '800',
    textTransform: "capitalize"
  },
  titleLight: {
    fontSize: FONT_SIZE_20,
    color: COLORS.textColor,
    fontWeight: '400',
  },
  subTitle: {
    fontSize: FONT_SIZE_14,
    color: COLORS.textColor,
    lineHeight: FONT_SIZE_16,
    fontWeight: '400',
  },
  divider: {
    borderBottomColor: COLORS.borderColor,
    borderBottomWidth: 1,
    paddingBottom: 16,
    marginBottom: 16,
  },
  surveyWrap: {
    marginVertical: 16,
  },
  btnWrap: {
    marginVertical: 16,
    paddingHorizontal: 20,
  },
  healthCheckPermissionWrap: {
    marginTop: -10,
    marginBottom: 8,
  },
  modalDescription: {
    fontSize: FONT_SIZE_16,
    color: COLORS.textColor,
    fontWeight: '600',
    textAlign: 'center',
  },
  modalDescriptionWrap: {
    marginVertical: 16,
  },
  healthCheckBtnWrap: {
    alignItems: "center"
  }
});
