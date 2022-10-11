import {StyleSheet, Dimensions, PixelRatio} from 'react-native';

// styles
import {COLORS} from '../../assets/styles/imports/variables';
import {
  FONT_SIZE_14,
  FONT_SIZE_20,
} from '../../assets/styles/imports/typography';

const width = Dimensions.get('window').width;
const height = Dimensions.get('window').height;

export const STYLE = StyleSheet.create({
  scrollWrap: {
    flex: 1,
    height: height,
    backgroundColor: 'rgba(0,0,0,0.4)',
    // backgroundColor: "red"
  },
  modalContainer: {
    flex: 1,
    // backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-start',
    paddingTop: 100,
    // height: height
  },
  modalView: {
    backgroundColor: COLORS.whiteColor,
    width: '90%',
    borderRadius: 21,
    marginLeft: 'auto',
    marginRight: 'auto',
    padding: 20,
    marginBottom: 60
  },
  modalCloseWrap: {
    alignItems: 'flex-end',
    marginTop: -16,
    marginRight: -12,
  },
  modalContentWrap: {
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  titleWrap: {
    width: '100%',
  },
  text: {
    fontSize: FONT_SIZE_20,
    color: COLORS.blackColor,
    fontWeight: '800',
    textAlign: 'center',
  },
  description: {
    fontSize: FONT_SIZE_14,
    color: COLORS.blackColor,
    fontWeight: '800',
    textAlign: 'left',
  },
  descriptionWrap: {
    marginHorizontal: 16,
  },
  modalFooterWrap: {
    marginTop: 16,
  },
  btnWrap: {
    flexDirection: 'row',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 24,
  },
  btnFullWidth: {
    width: '100%',
  },
  btnHalfWidth: {
    width: '48%',
  },
});
