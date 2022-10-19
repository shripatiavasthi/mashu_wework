import {StyleSheet, Dimensions, PixelRatio} from 'react-native';

// styles
import {COLORS} from '../../assets/styles/imports/variables';
import {
  FONT_REGULAR,
  FONT_SIZE_12,
  FONT_SIZE_14,
  FONT_SIZE_16,
  FONT_SIZE_18,
  FONT_SIZE_30,
} from '../../assets/styles/imports/typography';

export const STYLE = StyleSheet.create({
  flatCardWrap: {
    backgroundColor: COLORS.whiteColor,
    borderTopColor: COLORS.borderColor,
    borderTopWidth: 1,
  },
  flatCardHeaderWrap: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  flatCardContentWrap: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  flatCardShadow: {
    shadowColor: COLORS.borderColor,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 3.84,
    elevation: 6,
    marginHorizontal: -5,
  },

  cardWrap: {
    paddingVertical: 20,
    paddingHorizontal: 14,
    backgroundColor: COLORS.whiteColor,
    borderRadius: 8,
    marginBottom: 15,
  },
  cardImgWrap: {
    width: '100%',
  },
  shadowColor: {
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
  },
  cardContentWrap: {
    paddingVertical: 8,
  },
  cardContentCenterWrap: {
    alignItems: 'center',
  },
  cardFooterEndWrap: {
    marginTop: 8,
    alignItems: 'flex-end',
  },
  overline: {
    fontSize: FONT_SIZE_12,
    color: COLORS.blackColor,
    fontFamily: FONT_REGULAR,
    lineHeight: FONT_SIZE_18,
    letterSpacing: 0.1,
  },
  cardCloseBtn: {},
  titleWrap: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },

  // notification card
  notificationCard: {
    marginBottom: 0,
    borderBottomColor: COLORS.greyColor,
    borderBottomWidth: 1,
  },
  notificationCardNew: {
    marginBottom: 0,
    backgroundColor: COLORS.lightSkyBlueColor,
    borderBottomColor: COLORS.skyBlueColor,
    borderBottomWidth: 1,
  },
  notificationCardContent: {
    paddingLeft: 10,
  },

  // info card
  infoCardWrap: {
    // padding: 16,
    // overflow: "hidden"
  },
  infoTitleWrap: {
    marginVertical: 16,
  },
  infoTitle: {
    fontSize: FONT_SIZE_30,
    color: COLORS.blackColor,
    fontWeight: '800',
    fontFamily: FONT_REGULAR,
  },
  infoFooterEndWrap: {
    margin: 16,
  },
});
