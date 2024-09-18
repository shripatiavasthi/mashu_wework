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
import {padding} from '../../assets/styles/imports/mixin';

const CalendarPicker = props => {
  const [currentDate, setCurrentDate] = useState(
    props.initialDate || props.defaultDate || '',
  );
  const [currentYear, setCurrentYear] = useState(
    moment(props.initialDate || props.defaultDate || new Date()).year(),
  );
  const [currentMonth, setCurrentMonth] = useState(
    moment(props.initialDate || props.defaultDate || new Date()).month() + 1, // Months are zero-indexed in moment.js
  );

  useEffect(() => {
    if (props.initialDate) {
      setCurrentDate(props.initialDate);
      setCurrentYear(moment(props.initialDate).year());
      setCurrentMonth(moment(props.initialDate).month() + 1);
    } else if (!props.initialDate && !currentDate && props.defaultDate) {
      setCurrentDate(props.defaultDate);
      setCurrentYear(moment(props.defaultDate).year());
      setCurrentMonth(moment(props.defaultDate).month() + 1);
    }
  }, [props.initialDate, props.defaultDate]);

  const setCurrentDateCalendar = (val, dateString) => {
    setCurrentDate(val);
    props.selectedDate(val, dateString);
  };

  const handleYearChange = year => {
    setCurrentYear(year);
    const newDate = moment(currentDate)
      .year(year)
      .month(currentMonth - 1)
      .format('YYYY-MM-DD');
    setCurrentDateCalendar(newDate, moment(newDate));
  };

  const handleMonthChange = month => {
    setCurrentMonth(month);
    const newDate = moment(currentDate)
      .year(currentYear)
      .month(month - 1)
      .format('YYYY-MM-DD');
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

  const generateMonthOptions = () => {
    const months = moment.months();
    return months.map((month, index) => ({
      label: month,
      value: index + 1,
    }));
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
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <View style={styles.pickerContainer}>
          <Text style={styles.pickerLabel}>Year:</Text>
          <Picker
            selectedValue={currentYear}
            style={styles.picker}
            onValueChange={year => handleYearChange(year)}>
            {generateYearOptions().map(year => (
              <Picker.Item key={year} label={year.toString()} value={year} />
            ))}
          </Picker>
        </View>

        <View style={styles.pickerContainer}>
          <Text style={styles.pickerLabel}>Month:</Text>
          <Picker
            selectedValue={currentMonth}
            style={styles.picker}
            onValueChange={month => handleMonthChange(month)}>
            {generateMonthOptions().map(month => (
              <Picker.Item
                key={month.value}
                label={month.label}
                value={month.value}
              />
            ))}
          </Picker>
        </View>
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
    justifyContent: 'space-between',
    padding: 3,
  },
  pickerLabel: {
    fontSize: 16,

    fontWeight: 'bold',
    color: COLORS.blackColor,
  },
  picker: {
    width: 120,
    color: COLORS.blackColor,
    borderColor: COLORS.blackColor,
    backgroundColor: COLORS.whiteColor,
    borderRadius: 8,
  },
};

export default CalendarPicker;
