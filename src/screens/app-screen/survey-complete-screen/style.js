import { StyleSheet } from 'react-native';

// assets
import { COLORS } from '../../../assets/styles/imports/variables';
import { FONT_SIZE_22, FONT_SIZE_30 } from '../../../assets/styles/imports/typography';

export const STYLE = StyleSheet.create({
  successCardWrap: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    marginTop: -60
  },
  textWrap: {
    marginVertical: 24
  },
  title: {
    fontSize: FONT_SIZE_30,
    color: COLORS.greenColor,
    fontWeight: "800",
    textAlign: "center"
  },
  subTitle: {
    marginTop: 16,
    fontSize: FONT_SIZE_22,
    color: COLORS.textColor,
    fontWeight: "600",
    textAlign: "center"
  },
  btnWrap: {
    width: "100%"
  }
})