import React, {useContext} from 'react';
import {View, Image} from 'react-native';

import {List, Text, TouchableRipple} from 'react-native-paper';

// styles
import {STYLE} from './style';
import {COLORS} from '../../assets/styles/imports/variables';

// components
import {CheckBox} from '../index';

// redux
import {AuthContext} from '../../redux/store';
import {GLOBAL_ILLUSTRATION} from '../../assets/images/global-images';

const Tabs = props => {
  const {loginState} = useContext(AuthContext);

  // handle on change of check
  const handleChange = value => {
    let _dataArr = [...props.data];

    if (props.isMultiple) {
      _dataArr.some(elems => {
        if (elems.option_value === value) {
          elems.isSelected = !elems.isSelected;
        }
      });
    } else {
      _dataArr.some(elems => {
        if (elems.option_value === value) {
          elems.isSelected = true;
        } else {
          elems.isSelected = false;
        }
      });
    }

    // console.log(value, event, _dataArr, "value, event, _dataArr")

    props.onChange(value, _dataArr);
    console.log(value, _dataArr, 'selected checkbox');
    // props.onChange(_dataArr);
  };

  return (
    <View style={[STYLE.tabWrap]}>
      {props.data.map((item, index) => {
        console.log(item);
        return (
          <View
            style={[
              STYLE.tabItemWrap,
              {...(item.isSelected && STYLE.tabItemWrapActive)},
            ]}
            key={index}>
            <TouchableRipple
              style={[STYLE.tabItem]}
              rippleColor={COLORS.rippleColor}
              onPress={() => {
                handleChange(item.option_value);
              }}>
              <View style={[STYLE.tabInfoWrap]}>
                {(item?.option_value === 'sad' ||
                  item?.option_value === 'happy') && (
                  <Image
                    source={GLOBAL_ILLUSTRATION[item.option_value]}
                    style={[STYLE.labelImage]}
                  />
                )}
                {props.showLabel && (
                  <Text
                    style={[STYLE.label, item.isSelected && STYLE.labelActive]}>
                    {item?.option_value === 'happy' ? 'Happy' : 'Sad'}
                  </Text>
                )}
              </View>
            </TouchableRipple>
          </View>
        );
      })}
    </View>
  );
};

Tabs.defaultProps = {
  data: [],
  onChange: () => {},
  isMultiple: false,
  showLabel: true,
};

export default Tabs;
