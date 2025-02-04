import React, {useEffect, useState, useCallback} from 'react';
import {View, Text, TouchableOpacity, Platform} from 'react-native';
import moment from 'moment';
import _ from 'lodash';
import {Calendar} from 'react-native-calendars';
import DateTimePicker from 'react-native-modal-datetime-picker';

// styles
import {STYLE} from './style';
import {COLORS} from '../../assets/styles/imports/variables';
import {FONT_REGULAR} from '../../assets/styles/imports/typography';

const CalendarPicker = props => {
  const [currentDate, setCurrentDate] = useState(null);
  const [showDatePicker, setShowDatePicker] = useState(false);

  useEffect(() => {
    if (props.initialDate && moment(props.initialDate).isValid()) {
      setCurrentDate(moment(props.initialDate).format('YYYY-MM-DD'));
    } else {
      setCurrentDate(null);
    }
  }, [props.initialDate]);

  const setCurrentDateCalendar = useCallback(
    (val, dateString) => {
      if (moment(val).isValid()) {
        const formattedDate = moment(val).format('YYYY-MM-DD');
        setCurrentDate(formattedDate);
        props.selectedDate(formattedDate, dateString);
      }
    },
    [props],
  );

  const handleDateChange = (event, selectedDate) => {
    setShowDatePicker(false);
    if (
      event.type === 'set' &&
      selectedDate &&
      moment(selectedDate).isValid()
    ) {
      const formattedDate = moment(selectedDate).format('YYYY-MM-DD');
      setCurrentDate(formattedDate);
      props.selectedDate(formattedDate, moment(selectedDate));
    } else if (event.type === 'dismissed' && !currentDate) {
      setCurrentDate(null);
      props.selectedDate('', null);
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
    if (currentDate) {
      const newDate = moment(currentDate).month(month).format('YYYY-MM-DD');
      setCurrentDateCalendar(newDate, moment(newDate));
    }
  };

  const CustomHeader = React.useMemo(() => {
    return () => (
      <View style={styles.headerContainer}>
        <TouchableOpacity onPress={() => setShowDatePicker(true)}>
          <Text style={styles.headerText}>
            {currentDate
              ? moment(currentDate).format('MMMM YYYY')
              : 'Select Date'}
          </Text>
        </TouchableOpacity>
      </View>
    );
  }, [currentDate, setShowDatePicker]);

  return (
    <View style={[STYLE.cardWrap]}>
      {showDatePicker && (
        <DateTimePicker
          isVisible={showDatePicker}
          mode="date"
          onConfirm={(date) => handleDateChange({type: 'set'}, date)}
          onCancel={() => setShowDatePicker(false)}
          date={currentDate ? moment(currentDate).toDate() : new Date()}
          maximumDate={new Date()}
          textColor={COLORS.blackColor}
          accentColor={COLORS.primaryColor}
          themeVariant="light"
          style={{
            backgroundColor: COLORS.whiteColor,
          }}
        />
      )}
      <Calendar
        initialDate={currentDate || undefined}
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
          [currentDate]: currentDate
            ? {
                selected: true,
                selectedColor: COLORS.blackColor,
                color: COLORS.blackColor,
                marked: true,
                dotColor: '#50cebb',
              }
            : {},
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
