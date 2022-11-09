import React, {useEffect, useState, useContext} from 'react';
import {
  View,
  Image,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import moment from 'moment';
import _ from 'lodash';

import {Calendar} from 'react-native-calendars';

// styles
import {STYLE} from './style';
import {COLORS} from '../../assets/styles/imports/variables';
import {FONT_REGULAR} from '../../assets/styles/imports/typography';

const CalendarPicker = props => {
  const [currentDate, setCurrentDate] = useState('');
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  useEffect(() => {
    // const now = new Date();
    // const tomorrow = new Date();
    // tomorrow.setDate(now.getDate() + 1);

    // setStartDate(tomorrow.getTime());
    // const lastDay = new Date(now.getFullYear() + 1, 0);
    // setEndDate(lastDay.getTime());

    if (props.initialDate === '') {
      // setCurrentDate(moment(new Date()).format('YYYY-MM-DD'));
      // setCurrentDate('');
      return;
    } else {
      setCurrentDate(props.initialDate);
    }

    // console.log('====================================');
    // console.log('props.initialDate', props.initialDate);
    // console.log('====================================');
    // console.log('currentDate', currentDate);
    // console.log('====================================');
  }, []);

  const setCurrentDateCalendar = (val, dateString) => {
    // console.warn(val, moment(day.timestamp).format('DD'), moment(day.timestamp).subtract(0, "month").startOf("month").format('MMMM'), moment(day.timestamp).format('YYYY'), moment(day.timestamp).subtract(0, "month"), weekDay[moment(day.timestamp).day()]);
    setCurrentDate(val);
    // console.log(val, dateString, "CalendarPicker")
    props.selectedDate(val, dateString);
  };

  const getDisabledDates = (startDate, endDate, daysToDisable) => {
    const disabledDates = {};
    const start = moment(startDate);
    const end = moment(endDate);
    for (let m = moment(start); m.diff(end, 'days') <= 0; m.add(1, 'days')) {
      if (_.includes(daysToDisable, m.weekday())) {
        disabledDates[m.format('YYYY-MM-DD')] = {
          disabled: true,
          disableTouchEvent: true,
        };
      }
    }
    return disabledDates;
  };

  return (
    <View style={[STYLE.cardWrap]}>
      {console.log(
        'currentDate',
        currentDate,
        'props.initialDate',
        props.initialDate,
      )}
      <Calendar
        current={props.initialDate}
        initialDate={props.initialDate}
        markingType={'multi-dot'}
        style={{
          borderWidth: 0,
          borderColor: 'transparent',
          height: 320,
          borderRadius: 12,
          overflow: 'hidden',
        }}
        theme={{
          backgroundColor: COLORS.primaryColor,
          calendarBackground: COLORS.whiteColor,
          dayTextColor: COLORS.blackColor,
          selectedDayBackgroundColor: COLORS.primaryColor,
          todayTextColor: COLORS.blackColor,
          todayBackgroundColor: COLORS.whiteColor,
          textDayFontFamily: FONT_REGULAR,
          selectedDayTextColor: COLORS.whiteColor,
          arrowColor: COLORS.blackColor,
          textSectionTitleColor: COLORS.blackColor,
          monthTextColor: COLORS.blackColor,
          textDisabledColor: COLORS.greyColor,
          textDayFontWeight: '700',
          textDayHeaderFontWeight: '700',
          textMonthFontWeight: '700',
        }}
        // disabledDaysIndexes={[0, 1, 2, 3, 4, 5, 6]}
        markedDates={{
          [currentDate]: {
            selected: true,
            selectedColor: COLORS.blackColor,
            color: COLORS.blackColor,
            marked: true,
            dotColor: '#50cebb',
          },
          ...getDisabledDates(startDate, endDate, [0, 1, 2, 3, 4, 5, 6]),
        }}
        enableSwipeMonths={true}
        onDayPress={day => {
          setCurrentDateCalendar(day.dateString, day);
        }}
        maxDate={new Date()}
      />
    </View>
  );
};

CalendarPicker.defaultProps = {};

export default CalendarPicker;
