import React, {useEffect, useState} from 'react';
import {View, Text} from 'react-native';
import moment from 'moment';
import _ from 'lodash';
import {Calendar} from 'react-native-calendars';
import {Picker} from '@react-native-picker/picker';

// styles
import {STYLE} from './style';
import {COLORS} from '../../assets/styles/imports/variables';
import {FONT_REGULAR} from '../../assets/styles/imports/typography';

const CalendarPicker = props => {
  const [currentDate, setCurrentDate] = useState(
    props.initialDate || props.defaultDate || '',
  );
  const [currentYear, setCurrentYear] = useState(
    moment(props.initialDate || props.defaultDate || new Date()).year()
  );

  useEffect(() => {
    if (props.initialDate) {
      setCurrentDate(props.initialDate);
      setCurrentYear(moment(props.initialDate).year());
    } else if (!props.initialDate && !currentDate && props.defaultDate) {
      setCurrentDate(props.defaultDate);
      setCurrentYear(moment(props.defaultDate).year());
    }
  }, [props.initialDate, props.defaultDate]);

  const setCurrentDateCalendar = (val, dateString) => {
    setCurrentDate(val);
    props.selectedDate(val, dateString);
  };

  const handleYearChange = year => {
    setCurrentYear(year);
    // Create a new date by updating only the year while keeping the month and day unchanged
    const newDate = moment(currentDate).set('year', year).format('YYYY-MM-DD');
    setCurrentDateCalendar(newDate, moment(newDate));
  };

  const generateYearOptions = () => {
    const currentYear = moment().year();
    const startYear = currentYear - 100; // Allows selection from 100 years in the past
    const years = [];
    for (let i = startYear; i <= currentYear; i++) {
      years.push(i);
    }
    return years;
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
      {/* Year Picker */}
      <View style={styles.pickerContainer}>
        <Text style={styles.pickerLabel}>Select Year:</Text>
        <Picker
          selectedValue={currentYear}
          style={styles.picker}
          onValueChange={year => handleYearChange(year)}>
          {generateYearOptions().map(year => (
            <Picker.Item key={year} label={year.toString()} value={year} />
          ))}
        </Picker>
      </View>

      {/* Calendar */}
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

const styles = {
  pickerContainer: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  pickerLabel: {
    fontSize: 16,
    marginRight: 10,
    fontWeight: 'bold',
    color: COLORS.blackColor,
  },
  picker: {
    width: 120,
    borderColor: COLORS.blackColor,
    backgroundColor: COLORS.whiteColor,
    borderRadius: 8,
  },
};

export default CalendarPicker;
