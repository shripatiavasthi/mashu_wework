import React, {useEffect, useState} from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import moment from 'moment';
import _ from 'lodash';
import {Calendar} from 'react-native-calendars';
import DateTimePicker from '@react-native-community/datetimepicker';

// styles
import {STYLE} from './style';
import {COLORS} from '../../assets/styles/imports/variables';
import {FONT_REGULAR} from '../../assets/styles/imports/typography';

const CalendarPicker = props => {
  const [currentDate, setCurrentDate] = useState(() => {
    const initialDate = props.initialDate || props.defaultDate || new Date();
    return moment(initialDate).isValid()
      ? moment(initialDate).format('YYYY-MM-DD')
      : moment().format('YYYY-MM-DD');
  });

  const [showDatePicker, setShowDatePicker] = useState(false);

  useEffect(() => {
    if (props.initialDate && moment(props.initialDate).isValid()) {
      setCurrentDate(moment(props.initialDate).format('YYYY-MM-DD'));
    } else if (
      !props.initialDate &&
      props.defaultDate &&
      moment(props.defaultDate).isValid()
    ) {
      setCurrentDate(moment(props.defaultDate).format('YYYY-MM-DD'));
    }
  }, [props.initialDate, props.defaultDate]);

  const setCurrentDateCalendar = (val, dateString) => {
    if (moment(val).isValid()) {
      setCurrentDate(val);
      props.selectedDate(val, dateString);
    }
  };

  const handleDateChange = (event, selectedDate) => {
    setShowDatePicker(false);
    if (selectedDate && moment(selectedDate).isValid()) {
      const formattedDate = moment(selectedDate).format('YYYY-MM-DD');
      setCurrentDateCalendar(formattedDate, moment(selectedDate));
    }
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

  const handleMonthChange = month => {
    const newDate = moment(currentDate).month(month).format('YYYY-MM-DD');
    setCurrentDateCalendar(newDate, moment(newDate));
  };

  const CustomHeader = React.useMemo(() => {
    const headerDate = moment(currentDate).isValid()
      ? moment(currentDate)
      : moment();
    return () => (
      <View style={styles.headerContainer}>
        <TouchableOpacity onPress={() => setShowDatePicker(true)}>
          <Text style={styles.headerText}>
            {headerDate.format('MMMM YYYY')}
          </Text>
        </TouchableOpacity>
      </View>
    );
  }, [currentDate, setShowDatePicker]);

  return (
    <View style={[STYLE.cardWrap]}>
      {showDatePicker && (
        <DateTimePicker
          value={
            moment(currentDate).isValid()
              ? moment(currentDate).toDate()
              : new Date()
          }
          mode="date"
          display="default"
          onChange={handleDateChange}
          maximumDate={new Date()}
        />
      )}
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
        onMonthChange={month => {
          handleMonthChange(month.month - 1);
        }}
        maxDate={new Date().toISOString().split('T')[0]}
        renderHeader={CustomHeader}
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
  dateText: {
    fontSize: 16,
    color: COLORS.blackColor,
    marginLeft: 10,
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 10,
  },
  headerText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.blackColor,
  },
  arrowText: {
    fontSize: 24,
    color: COLORS.blackColor,
  },
};

export default CalendarPicker;
