import {StyleSheet} from 'react-native';

// assets
import {COLORS} from '../../../assets/styles/imports/variables';
import {
  FONT_REGULAR,
  FONT_SIZE_16,
  FONT_SIZE_24,
  FONT_SIZE_14,
  FONT_SIZE_18,
  FONT_SIZE_20,
} from '../../../assets/styles/imports/typography';

export const STYLE = StyleSheet.create({
  cardBlankWrap: {
    marginTop: 50,
  },
  btnWrap: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 8,
    backgroundColor: COLORS.whiteColor,
    justifyContent: 'space-between',
    borderTopColor: COLORS.greyColor,
    borderTopWidth: 1,
    zIndex: 2,
  },
  btnContain: {
    width: '48%',
  },
  titleWrap: {
    marginTop: 16,
    marginBottom: 16,
    paddingHorizontal: 16,
  },
  title: {
    fontSize: FONT_SIZE_24,
    fontWeight: '800',
    color: COLORS.blackColor,
  },
  subTitleWrap: {
    marginBottom: 16,
  },
  subTitle: {
    fontSize: FONT_SIZE_18,
    fontWeight: '600',
    color: COLORS.blackColor,
  },
  subTitleHTMLWrap: {
    marginBottom: -16,
  },
  progressTitleWrap: {
    alignItems: 'center',
  },
  progressWrap: {
    marginVertical: 16,
  },
  progressTitleWrap: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  progresstitle: {
    fontSize: FONT_SIZE_14,
    color: COLORS.blackColor,
    fontWeight: '800',
    padding: 2,
  },
  progressSubTitle: {
    fontSize: FONT_SIZE_14,
    color: COLORS.textColor,
    fontWeight: '600',
  },
  progressBar: {
    backgroundColor: COLORS.greyColor,
    height: 8,
    borderRadius: 8,
  },
  quizOptionWrap: {
    marginVertical: 24,
  },
  rangeSliderWrap: {
    marginBottom: 32,
  },
  sliderWrap: {
    // marginTop: 16
  },
  modalText: {
    fontSize: FONT_SIZE_20,
    color: COLORS.blackColor,
    fontWeight: '800',
    textAlign: 'center',
  },
  modalDescription: {
    fontSize: FONT_SIZE_14,
    color: COLORS.textColor,
    fontWeight: '600',
    textAlign: 'left',
  },
  modalDescriptionWrap: {
    marginVertical: 16,
  },
});
