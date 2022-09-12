import {StyleSheet} from 'react-native';

// assets
import {COLORS} from '../../assets/styles/imports/variables';
import {
  FONT_SIZE_12,
  FONT_REGULAR,
  FONT_SIZE_10,
  FONT_SIZE_18,
  FONT_SIZE_16,
  FONT_SIZE_14,
} from '../../assets/styles/imports/typography';

export const STYLE = StyleSheet.create({
  cardWrap: {
    paddingHorizontal: 16,
    paddingVertical: 24,
    backgroundColor: COLORS.lightSkyBlueColor,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.lightSkyBlueBorderColor,
    position: "relative"
  },
  cardBagdeWrap: {
    position: "absolute",
    backgroundColor: COLORS.orangeColor,
    paddingVertical: 2,
    paddingHorizontal: 24,
    borderRadius: 50,
    top: -11,
    left: 12
  },
  badge: {
    fontSize: FONT_SIZE_12,
    fontWeight: "600",
    color: COLORS.blackColor
  },
  cardFootertWrap: {
    marginTop: 16
  },
  title: {
    color: COLORS.darkBlueColor,
    fontSize: FONT_SIZE_18,
    fontWeight: "800"
  },
  subTitle: {
    color: COLORS.textColor,
    fontSize: FONT_SIZE_14,
    fontWeight: "600"
  },
  progressCountWrap: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4
  },
  progressCountBold: {
    color: COLORS.blackColor,
    fontSize: FONT_SIZE_16,
    fontWeight: "800"
  },
  progressCount: {
    color: COLORS.textColor,
    fontSize: FONT_SIZE_14,
    fontWeight: "600",
    marginBottom: -4
  },


  listWrap: {
    flexDirection: "row",
    alignItems: "center",
  },
  listWrap: {
    flexDirection: "row-reverse",
    alignItems: "center",
  },
  listAvtarWrap: {
    width: 50
  },
  listContentWrap: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "85%",
    marginLeft: 24
  },
  listReverseContentWrap: {
    marginLeft: 0,
    marginRight: 0
  }
});
