import {StyleSheet, Dimensions} from 'react-native';

import {COLORS} from '../../assets/styles/imports/variables';
import {
  FONT_SIZE_16,
  FONT_SIZE_14,
} from '../../assets/styles/imports/typography';

const windowWidth = Dimensions.get('window').width;

export const STYLE = StyleSheet.create({
  btnWrap: {
    width: 44,
    height: 44,
    backgroundColor: COLORS.whiteColor,
    borderRadius: 44,
    // position: 'absolute',
    // bottom: 80,
    shadowColor: COLORS.shadowColor,
    shadowOffset: {
      width: 1,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
    left: (windowWidth / 2) - 22,
    justifyContent: "center",
  },
  arrowWrap : {
    height:30,
    aspectRatio:1,
    position:'absolute',
  },
  thumbImg: {
    resizeMode: "cover",
    width: 20,
    height: 20,
    left: 12
  }
});
