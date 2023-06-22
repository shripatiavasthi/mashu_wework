import {StyleSheet, Text, View, Dimensions, Platform} from 'react-native';

// styles
import {COLORS} from '../../assets/styles/imports/variables';
import {
  FONT_REGULAR,
  FONT_SIZE_14,
} from '../../assets/styles/imports/typography';

export const LOADER_STYLE = StyleSheet.create({
  container: {
    backgroundColor: COLORS.lightGreyColor,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: FONT_SIZE_14,
    fontFamily: FONT_REGULAR,
    color: COLORS.textColor,
    marginTop: 10,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height:
      Platform.OS === 'android' ? '100%' : Dimensions.get('window').height,
    backgroundColor: 'rgba(0,0,0,0.4)',
    zIndex: 6,
  },
  loaderWrap: {
    padding: 24,
    backgroundColor: COLORS.whiteColor,
    borderRadius: 16,
  },
});
