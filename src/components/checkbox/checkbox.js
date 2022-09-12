import React, { useState } from 'react';
import { View } from 'react-native';

import { IconButton, TouchableRipple } from 'react-native-paper';


// styles
import { CHECKBOX_STYLE } from "./checkbox-style";
import { COLORS } from '../../assets/styles/imports/variables';

// images
import { GLOBAL_ICON } from '../../assets/images/global-images';

const CheckBox = (props) => {


  const handleChange = (value) => (event) => {
    props.onChange(!value)
  }

  return (
    <View
      style={[CHECKBOX_STYLE.checkBoxWrap]}
    >
      <TouchableRipple
        onPress={handleChange(props.checked)}
        style={[CHECKBOX_STYLE.checkBoxWrap, {...props.checked && CHECKBOX_STYLE.checkBoxWrapActive}]}
      >
        <React.Fragment>
          {
            props.checked && (
              <IconButton
                icon={GLOBAL_ICON.tick}
                color={props.color}
                size={16}
                
              />
            )
          }
        </React.Fragment>
      </TouchableRipple>
    </View>
  )
}


CheckBox.defaultProps = {
  onChange : ()=>{},
}


export default CheckBox