import React, {useContext, useEffect, useState} from 'react';
import {View} from 'react-native';
import {List, Text} from 'react-native-paper';

// styles
import {CHECKBOX_STYLE} from './checkbox-style';
import {COLORS} from '../../assets/styles/imports/variables';

// components
import {CheckBox} from '../index';

// redux
import {AuthContext} from '../../redux/store';

const CheckboxList = props => {
  const {loginState} = useContext(AuthContext);
  const [data, setData] = useState(props.data);

  useEffect(() => {
    // Initialize selection based on defaultSelected prop
    const updatedData = data.map(item => ({
      ...item,
      isSelected: props.defaultSelected.includes(item.option_value),
    }));
    setData(updatedData);
  }, [props.defaultSelected]);

  // handle on change of check
  const handleChange = value => {
    let _dataArr = [...data];

    _dataArr = _dataArr.map(elems => {
      if (elems.option_value === value) {
        return {...elems, isSelected: !elems.isSelected};
      }
      return elems;
    });

    setData(_dataArr);
    props.onChange(value, _dataArr);
  };

  return (
    <View style={[CHECKBOX_STYLE.listItemWrap]}>
      {data.map((item, index) => {
        return (
          <List.Item
            key={index}
            title={
              <Text
                style={[
                  CHECKBOX_STYLE.listTitle,
                  {...(item.isSelected && CHECKBOX_STYLE.listTitleActive)},
                ]}>
                {item.option_text}
              </Text>
            }
            titleStyle={CHECKBOX_STYLE.listTitle}
            left={props => (
              <View style={[CHECKBOX_STYLE.listLeftItem]}>
                <CheckBox
                  color={COLORS.primaryColor}
                  checked={item.isSelected}
                  onChange={() => {
                    handleChange(item.option_value);
                  }}
                />
              </View>
            )}
            style={[
              CHECKBOX_STYLE.list,
              {...(item.isSelected && CHECKBOX_STYLE.listActive)},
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

CheckboxList.defaultProps = {
  data: [],
  onChange: () => {},
  defaultSelected: [], 
};

export default CheckboxList;
