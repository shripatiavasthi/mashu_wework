import React, {useContext, useEffect, useState} from 'react';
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
  const [data, setData] = useState(props.data);

  // Initialize the selection state based on defaultSelected prop
  useEffect(() => {
    if (props.defaultSelected !== undefined) {
      setData(prevData =>
        prevData.map(item => ({
          ...item,
          isSelected: item.option_value === props.defaultSelected,
        })),
      );
    }
  }, [props.defaultSelected]);

  // handle on change of check
  const handleChange = value => {
    let _dataArr = [...data];

    if (props.isMultiple) {
      _dataArr = _dataArr.map(elems => {
        if (elems.option_value === value) {
          elems.isSelected = !elems.isSelected;
        }
        return elems;
      });
    } else {
      _dataArr = _dataArr.map(elems => {
        if (elems.option_value === value) {
          elems.isSelected = true;
        } else {
          elems.isSelected = false;
        }
        return elems;
      });
    }

    setData(_dataArr);
    props.onChange(value, _dataArr);
    console.log(value, _dataArr, 'selected checkbox');
  };

  return (
    <View style={[STYLE.tabWrap]}>
      {data.map((item, index) => {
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
                {item?.image != '' && (
                  <Image
                    source={GLOBAL_ILLUSTRATION[item.option_value]}
                    style={[STYLE.labelImage]}
                  />
                )}
                {props.showLabel && (
                  <Text
                    style={[STYLE.label, item.isSelected && STYLE.labelActive]}>
                    {item.option_text}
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
  defaultSelected: undefined,
};

export default Tabs;
