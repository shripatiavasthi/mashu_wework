import React, {useEffect, useState, useContext} from 'react';
import {
  View,
  Image,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import {SvgUri} from 'react-native-svg';
import moment from 'moment-timezone';
import {Text, ProgressBar} from 'react-native-paper';

// styles
import {STYLE} from './style';
import {GLOBAL_STYLE} from '../../assets/styles/global-style';
import {FONT_SIZE_14} from '../../assets/styles/imports/typography';
import {COLORS} from '../../assets/styles/imports/variables';

// images
import {GLOBAL_IMAGES, GLOBAL_ICON} from '../../assets/images/global-images';
import StepSvg from '../../assets/images/imports/illustration/step.svg';
import SleepSvg from '../../assets/images/imports/illustration/sleep.svg';

// redux
import {AuthContext} from '../../redux/store';
import {SURVEY_QUIZ} from '../../services/service';

const SurveyPendingCard = props => {
  const [currentQuiz, setCurrentQuiz] = useState(0);
  const {loginState} = useContext(AuthContext);

  useEffect(() => {
    console.log(
      'DATE & LENGTH',
      props,
      loginState.currentQuiz,
      'props.length',
      props.length,
      loginState.quizCount / props.length,
    );
  }, [props, loginState.quizCount]);

  return (
    <View style={[STYLE.cardWrap]}>
      <View style={[STYLE.cardBagdeWrap]}>
        <Text style={[STYLE.badge]}>Pending Survey</Text>
      </View>
      <View style={[STYLE.cardContentWrap]}>
        <View style={[STYLE.titleWrap]}>
          <Text style={[STYLE.title]}>Workforce survey</Text>
          <Text style={[STYLE.subTitle]}>
            {/* {moment(props.date).format('MMM D, YYYY | h:mm a')} */}
            {moment
              .tz(props.date, 'US/Mountain')
              .format('MMM D, YYYY | h:mm a')}
          </Text>
        </View>
      </View>
      <View style={[STYLE.cardFootertWrap]}>
        <View style={[STYLE.progressWrap]}>
          <View style={[STYLE.progressCountWrap]}>
            <Text style={[STYLE.progressCountBold]}>
              {props.length != null &&
                Math.round((loginState.quizCount / props.length) * 100)}{' '}
              %
            </Text>
            <Text style={[STYLE.progressCount]}> of survey completed</Text>
          </View>
          <ProgressBar
            progress={loginState.quizCount / props.length}
            color={COLORS.redColor}
            style={{
              backgroundColor: COLORS.whiteColor,
              height: 8,
              borderRadius: 8,
            }}
          />
        </View>
      </View>
    </View>
  );
};

export default SurveyPendingCard;
