import {StyleSheet} from 'react-native';

// assets
import {COLORS} from '../../assets/styles/imports/variables';
import {
  FONT_REGULAR,
  FONT_SIZE_16,
  FONT_SIZE_24,
} from '../../assets/styles/imports/typography';

export const STYLE = StyleSheet.create({
  tabWrap: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginVertical: -8,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  tabItemWrap: {
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: COLORS.whiteColor,
    margin: 8,
    borderWidth: 1,
    borderColor: COLORS.borderColor,
    width: '45%',
    // padding: 8,
  },
  tabItemWrapActive: {
    borderColor: COLORS.primaryColor,
    // padding: 8,
  },
  labelImage: {
    width: 65,
    height: 65,
    resizeMode: 'cover',
  },
  tabItem: {
    padding: 8,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 100,
  },
  label: {
    color: COLORS.blackColor,
    fontFamily: FONT_REGULAR,
    fontWeight: '700',
    fontSize: FONT_SIZE_16,
    marginLeft: 8,
    textAlign: 'center',
    textTransform: 'capitalize',
  },
  labelActive: {
    color: COLORS.greenColor,
  },
});
