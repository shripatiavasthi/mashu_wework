import React, { useState } from 'react';
import { View } from 'react-native';

import { IconButton, TouchableRipple } from 'react-native-paper';


// styles
import { RADIO_STYLE } from "./radio-style";
import { COLORS } from '../../assets/styles/imports/variables';

// images
import { GLOBAL_ICON } from '../../assets/images/global-images';

const Radio = (props) => {


  const handleChange = (value) => (event) => {
    props.onChange(!value)
  }

  return (
    <View
      style={[RADIO_STYLE.radioBoxWrap]}
    >
      <TouchableRipple
        onPress={handleChange(props.checked)}
        style={[RADIO_STYLE.radioBoxWrap, {...props.checked && RADIO_STYLE.radioWrapActive}]}
      >
        <React.Fragment>
          {
            props.checked && (
              <IconButton
                icon={GLOBAL_ICON.fillCircle}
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

Radio.defaultProps = {
  onChange : ()=>{},
}


export default Radio