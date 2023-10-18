import React, {useContext} from 'react';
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

  // handle on change of check
  const handleChange = value => {
    let _dataArr = [...props.data];
    _dataArr.some(elems => {
      if (elems.option_value === value) {
        elems.isSelected = !elems.isSelected;
      }
    });

    // console.log(value, event, _dataArr, "value, event, _dataArr")

    props.onChange(value, _dataArr);
    // console.log(value, _dataArr, 'selected checkbox');
    // props.onChange(_dataArr);
  };

  return (
    <View style={[CHECKBOX_STYLE.listItemWrap]}>
      {props.data.map((item, index) => {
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
};

export default CheckboxList;
