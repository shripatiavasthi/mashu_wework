import React, {useEffect, useState} from 'react';
import {View} from 'react-native';
import moment from 'moment';
import _ from 'lodash';
import {Calendar} from 'react-native-calendars';

// styles
import {STYLE} from './style';
import {COLORS} from '../../assets/styles/imports/variables';
import {FONT_REGULAR} from '../../assets/styles/imports/typography';

const CalendarPicker = props => {
  const [currentDate, setCurrentDate] = useState(
    props.initialDate || props.defaultDate || '',
  );

  useEffect(() => {
    if (props.initialDate) {
      setCurrentDate(props.initialDate);
    } else if (!props.initialDate && !currentDate && props.defaultDate) {
      setCurrentDate(props.defaultDate);
    }
  }, [props.initialDate, props.defaultDate]);

  const setCurrentDateCalendar = (val, dateString) => {
    setCurrentDate(val);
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
      <Calendar
        current={currentDate}
        initialDate={currentDate}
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
        markedDates={{
          [currentDate]: {
            selected: true,
            selectedColor: COLORS.blackColor,
            color: COLORS.blackColor,
            marked: true,
            dotColor: '#50cebb',
          },
          ...getDisabledDates(
            props.startDate,
            props.endDate,
            [0, 1, 2, 3, 4, 5, 6],
          ),
        }}
        enableSwipeMonths={true}
        onDayPress={day => {
          setCurrentDateCalendar(day.dateString, day);
        }}
        maxDate={new Date().toISOString().split('T')[0]}
      />
    </View>
  );
};

CalendarPicker.defaultProps = {
  initialDate: '',
  defaultDate: null,
  selectedDate: () => {},
  startDate: null,
  endDate: null,
};

export default CalendarPicker;
