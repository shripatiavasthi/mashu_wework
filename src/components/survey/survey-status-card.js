import React, {useEffect, useState} from 'react';
import {
  View,
  Image,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import moment from 'moment-timezone';
import {SvgUri} from 'react-native-svg';

import {Text, ProgressBar} from 'react-native-paper';

// styles
import {STYLE} from './style';
import {GLOBAL_STYLE} from '../../assets/styles/global-style';
import {FONT_SIZE_14} from '../../assets/styles/imports/typography';
import {COLORS} from '../../assets/styles/imports/variables';

// images
import {GLOBAL_IMAGES, GLOBAL_ICON} from '../../assets/images/global-images';
import SurveyBoardSvg from '../../assets/images/imports/illustration/survey_board.svg';

const SurveyStatusCard = props => {
  useEffect(() => {}, []);

  return (
    <View style={[STYLE.cardWrap]}>
      <View style={[STYLE.cardContentWrap]}>
        <View style={[STYLE.listWrap, STYLE.listReverseWrap]}>
          <View style={[STYLE.listAvtarWrap]}>
            <SurveyBoardSvg />
          </View>
          <View style={[STYLE.listContentWrap, STYLE.listReverseContentWrap]}>
            <View style={[STYLE.listDescriptionWrap]}>
              <Text style={[STYLE.title]}>Last Survey Submitted</Text>
              <Text style={[STYLE.subTitle]}>
                {/* {moment(props.date).format('MMM D, YYYY | h:mm a')} */}
                {moment
                  .tz(props.date, 'US/Mountain')
                  .format('MMM D, YYYY | h:mm a')}
              </Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

export default SurveyStatusCard;
