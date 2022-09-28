import {StyleSheet} from 'react-native';

// styles
import {COLORS} from '../../assets/styles/imports/variables';

export const NO_INTERNET_STYLE = StyleSheet.create({
  safeAreaView: {
    flex: 1,
    position: 'relative',
    position: 'absolute',
    bottom: 0,
    left: 0,
    height: '100%',
    width: '100%',
  },
  upperContentWrap: {
    backgroundColor: COLORS.whiteColor,
    height: '100%',
    top: 0,
    left: 0,
    height: '50%',
    width: '100%',
    position: 'absolute',
    opacity: 0.9,
  },
  alertWrap: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.whiteColor,
    height: '50%',
    bottom: 0,
    left: 0,
    height: '50%',
    width: '100%',
    position: 'absolute',
  },
  imageWrap: {
    width: 100,
    height: 100,
    color: '#000',
  },
  textWrapContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  text: {
    fontSize: 16,
    color: COLORS.textColor,
    marginTop: 48,
    textAlign: 'center',
    width: '70%',
    lineHeight: 22,
  },
  btnWrap: {
    width: 200,
    marginTop: 48,
  },
});
