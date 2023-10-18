import React, {useState} from 'react';
import {View} from 'react-native';

import {List, Text} from 'react-native-paper';

// styles
import {RADIO_STYLE} from './radio-style';
import {COLORS} from '../../assets/styles/imports/variables';

// components
import {Radio} from '../index';

const RadioList = props => {
  // handle on change of check
  const handleChange = value => {
    // let tempArr = dataArr.map(data => data.value == value);
    let _dataArr = [...props.data];
    _dataArr.some(elems => {
      if (elems.option_value === value) {
        elems.isSelected = true;
      } else {
        elems.isSelected = false;
      }
    });

    // console.log(_dataArr, "tempArr")
    props.onChange(value, _dataArr);
    // console.log(value, _dataArr, 'selected radio');
  };

  return (
    <View style={[RADIO_STYLE.listItemWrap]}>
      {props.data.map((item, index) => {
        return (
          <List.Item
            key={index}
            title={
              <Text
                style={[
                  RADIO_STYLE.listTitle,
                  {...(item.isSelected && RADIO_STYLE.listTitleActive)},
                ]}>
                {item.option_text}
              </Text>
            }
            titleStyle={RADIO_STYLE.listTitle}
            left={props => (
              <View style={[RADIO_STYLE.listLeftItem]}>
                <Radio
                  color={COLORS.primaryColor}
                  checked={item.isSelected}
                  onChange={() => {
                    handleChange(item.option_value);
                  }}
                />
              </View>
            )}
            style={[
              RADIO_STYLE.list,
              {...(item.isSelected && RADIO_STYLE.listActive)},
            ]}
            onPress={() => {
              handleChange(item.option_value);
            }}
            rippleColor={COLORS.rippleColor}
          />
        );
      })}
    </View>
  );
};

RadioList.defaultProps = {
  data: [],
  onChange: () => {},
};

export default RadioList;
