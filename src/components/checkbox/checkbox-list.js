import React, {useContext} from 'react';
import {View} from 'react-native';
import {List, Text} from 'react-native-paper';
import {CHECKBOX_STYLE} from './checkbox-style';
import {COLORS} from '../../assets/styles/imports/variables';
import {CheckBox} from '../index';
import {AuthContext} from '../../redux/store';

const CheckboxList = props => {
  const {loginState} = useContext(AuthContext);

  // handle on change of checkbox
  const handleChange = value => {
    let _dataArr = [...props.data];
    _dataArr = _dataArr.map(elems => {
      if (elems.option_value === value) {
        return { ...elems, isSelected: !elems.isSelected }; // toggle the isSelected value
      }
      return elems;
    });

    // Pass the updated options array back to the parent component
    props.onChange(_dataArr);
    console.log(value, _dataArr, 'updated checkbox list');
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
                  item.isSelected && CHECKBOX_STYLE.listTitleActive,
                ]}>
                {item.option_text}
              </Text>
            }
            titleStyle={CHECKBOX_STYLE.listTitle}
            left={() => (
              <View style={CHECKBOX_STYLE.listLeftItem}>
                <CheckBox
                  color={COLORS.greenColor}
                  checked={item.isSelected}
                  onChange={() => {
                    handleChange(item.option_value);
                  }}
                />
              </View>
            )}
            style={[
              CHECKBOX_STYLE.list,
              item.isSelected && CHECKBOX_STYLE.listActive,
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
