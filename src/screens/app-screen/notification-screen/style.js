import {StyleSheet} from 'react-native';

// assets
import {COLORS} from '../../../assets/styles/imports/variables';
import {
  FONT_REGULAR,
  FONT_SIZE_14,
  FONT_SIZE_16,
  FONT_SIZE_20,
  FONT_SIZE_22,
  FONT_SIZE_30,
} from '../../../assets/styles/imports/typography';

export const STYLE = StyleSheet.create({
  titleWrap: {
    marginVertical: 0,
    marginLeft: -14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  notifiyActive: {
    backgroundColor: COLORS.musturdColor,
    borderTopColor: COLORS.musturdBorderColor,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.musturdBorderColor,
  },
  title: {
    fontSize: FONT_SIZE_20,
    color: COLORS.blackColor,
    fontWeight: '800',
  },
  notifyListWrap: {},
  notifyTitle: {
    fontSize: FONT_SIZE_14,
    fontWeight: '800',
    color: COLORS.blackColor,
    width: '85%',
    paddingBottom: 6,
  },
  notifySubTitle: {
    fontSize: FONT_SIZE_14,
    fontWeight: '600',
    color: COLORS.blackColor,
  },
  noNotificationContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 32,
  },
});
