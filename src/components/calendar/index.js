import React, {useEffect, useState, useContext} from 'react';
import {
  View,
  Image,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import { Calendar } from 'react-native-calendars';

// styles
import {STYLE} from './style';
import {COLORS} from '../../assets/styles/imports/variables';
import { FONT_REGULAR } from '../../assets/styles/imports/typography';

const CalendarPicker = props => {

  const [currentDate, setCurrentDate] = useState('');

  useEffect(() => {}, []);

  const setCurrentDateCalendar = (val, dateString) => {
    // console.warn(val, moment(day.timestamp).format('DD'), moment(day.timestamp).subtract(0, "month").startOf("month").format('MMMM'), moment(day.timestamp).format('YYYY'), moment(day.timestamp).subtract(0, "month"), weekDay[moment(day.timestamp).day()]);
    setCurrentDate(val);
    // console.log(val, dateString, "CalendarPicker")
    props.selectedDate(val, dateString)
  }



  return (
    <View
      style={[STYLE.cardWrap]}
    >
      <Calendar
        style={{
            borderWidth: 0,
            borderColor: 'transparent',
            height: 320,
            borderRadius: 12,
            overflow: 'hidden'
        }}
        theme={{
            backgroundColor: COLORS.primaryColor,
            calendarBackground: COLORS.whiteColor,
            dayTextColor: COLORS.blackColor,
            selectedDayBackgroundColor: COLORS.primaryColor,
            todayTextColor: COLORS.primaryColor,
            textDayFontFamily: FONT_REGULAR,
            selectedDayTextColor: COLORS.whiteColor,
            arrowColor: COLORS.blackColor,
            textSectionTitleColor: COLORS.blackColor,
            monthTextColor: COLORS.blackColor,
            textDisabledColor: COLORS.greyColor,
            textDayFontWeight:'700',
            textDayHeaderFontWeight:'700',
            textMonthFontWeight:'700'
        }}
        markedDates={{
          [currentDate]: { selected: true, selectedColor: COLORS.greenColor, color: COLORS.blackColor },
        }}
        enableSwipeMonths={true}
        onDayPress={(day) => { setCurrentDateCalendar(day.dateString, day) }}
      />
    </View>
  );
};

CalendarPicker.defaultProps = {

}

export default CalendarPicker;
