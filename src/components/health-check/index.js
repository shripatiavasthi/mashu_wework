import React, {useEffect, useState} from 'react';
import {
  View,
  Image,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import {SvgUri} from 'react-native-svg';
import moment from 'moment-timezone';

import {IconButton, Text, Caption} from 'react-native-paper';

// styles
import {STYLE} from './style';
import {GLOBAL_STYLE} from '../../assets/styles/global-style';
import {FONT_SIZE_14} from '../../assets/styles/imports/typography';
import {COLORS} from '../../assets/styles/imports/variables';

// images
import {GLOBAL_IMAGES, GLOBAL_ICON} from '../../assets/images/global-images';
import StepSvg from '../../assets/images/imports/illustration/step.svg';
import SleepSvg from '../../assets/images/imports/illustration/sleep.svg';

const HealthCheckStep = props => {
  useEffect(() => {}, []);

  return (
    <View style={[STYLE.listWrap]}>
      <View style={[STYLE.listAvtarWrap]}>
        <StepSvg />
      </View>
      <View style={[STYLE.listContentWrap]}>
        <View style={[STYLE.listDescriptionWrap]}>
          <Text style={[STYLE.title]}>STEPS</Text>
          <Text style={[STYLE.overline]}>
            {/* {moment(new Date()).format('MMM D, YYYY | h:mm a')} */}
            {moment
              .tz(new Date(), 'US/Mountain')
              .format('MMM D, YYYY | h:mm a')}
          </Text>
        </View>
        <View style={[STYLE.listDescriptionWrap]}>
          <View style={[STYLE.titleWrap]}>
            <Text style={[STYLE.titleBold, {color: COLORS.blueColor}]}>
              {props.stepCount}{' '}
            </Text>
            <Text style={[STYLE.subTitleReg, {marginBottom: -6}]}>Steps</Text>
          </View>
          {/* <Text style={[STYLE.overline, STYLE.textRight]}>7000 Steps</Text> */}
        </View>
      </View>
    </View>
  );
};

const HealthCheckSleep = props => {
  useEffect(() => {}, []);

  return (
    <View style={[STYLE.listWrap]}>
      <View style={[STYLE.listAvtarWrap]}>
        <SleepSvg />
      </View>
      <View style={[STYLE.listContentWrap]}>
        <View style={[STYLE.listDescriptionWrap]}>
          <Text style={[STYLE.title]}>SLEEP</Text>
          <Text style={[STYLE.overline]}>
            {/* {moment(new Date()).format('MMM D, YYYY | h:mm a')} */}
            {moment
              .tz(new Date(), 'US/Mountain')
              .format('MMM D, YYYY | h:mm a')}
          </Text>
        </View>
        <View style={[STYLE.listDescriptionWrap]}>
          <View style={[STYLE.titleWrap]}>
            <Text style={[STYLE.titleBold, {color: COLORS.redColor}]}>
              {props.hour}{' '}
            </Text>
            <Text style={[STYLE.subTitleReg, {marginBottom: -6}]}>H </Text>

            <Text style={[STYLE.titleBold, {color: COLORS.redColor}]}>
              {props.minute}{' '}
            </Text>
            <Text style={[STYLE.subTitleReg, {marginBottom: -6}]}>M</Text>
          </View>
          <Text style={[STYLE.overline, STYLE.textRight]}>
            {props.sleepHour} Hours
          </Text>
        </View>
      </View>
    </View>
  );
};

export {HealthCheckStep, HealthCheckSleep};
