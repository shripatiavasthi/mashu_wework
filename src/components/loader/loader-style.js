import {StyleSheet, Text, View} from 'react-native';

// styles
import {COLORS} from '../../assets/styles/imports/variables';

export const LOADER_STYLE = StyleSheet.create({
  container: {
    backgroundColor: COLORS.lightGreyColor,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
