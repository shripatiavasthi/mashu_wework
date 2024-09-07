import React, {useState, useEffect} from 'react';
import {View} from 'react-native';
import {List, Text} from 'react-native-paper';

// styles
import {RADIO_STYLE} from './radio-style';
import {COLORS} from '../../assets/styles/imports/variables';

// components
import {Radio} from '../index';

const RadioList = props => {
  const [selectedValue, setSelectedValue] = useState(props.defaultValue);

  useEffect(() => {
    if (props.defaultValue) {
      setSelectedValue(props.defaultValue);
    }
  }, [props.defaultValue, props.data]);

  // handle on change of check
  const handleChange = value => {
    setSelectedValue(value);

    // Update the selection state of the radio items
    let _dataArr = [...props.data];
    _dataArr.forEach(elems => {
      elems.isSelected = elems.option_value === value;
    });

    // Notify the parent component
    props.onChange(value, _dataArr);
  };

  return (
    <View style={[RADIO_STYLE.listItemWrap]}>
      {props.data.map((item, index) => {
        const isSelected = item.option_value === selectedValue;
        return (
          <List.Item
            key={index}
            title={
              <Text
                style={[
                  RADIO_STYLE.listTitle,
                  isSelected && RADIO_STYLE.listTitleActive,
                ]}>
                {item.option_text}
              </Text>
            }
            titleStyle={RADIO_STYLE.listTitle}
            left={props => (
              <View style={[RADIO_STYLE.listLeftItem]}>
                <Radio
                  color={COLORS.primaryColor}
                  checked={isSelected}
                  onChange={() => {
                    handleChange(item.option_value);
                  }}
                />
              </View>
            )}
            style={[RADIO_STYLE.list, isSelected && RADIO_STYLE.listActive]}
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

// Add a defaultValue prop
RadioList.defaultProps = {
  data: [],
  defaultValue: null,
  onChange: () => {},
};

export default RadioList;
