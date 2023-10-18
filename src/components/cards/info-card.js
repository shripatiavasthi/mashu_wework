import React, {Component} from 'react';
import {View, Text} from 'react-native';

// styles
import {STYLE} from './style';

const InfoCard = props => {
  return (
    <View style={[STYLE.shadowColor, STYLE.infoCardWrap]}>
      <View style={[STYLE.cardContentCenterWrap]}>
        {
          props.image != null && (
            <View style={[STYLE.cardImgWrap]}>
              {props.image}
            </View>
          )
        }
        {
          props.title != null && (
            <View style={[STYLE.infoTitleWrap]}>
              <Text style={[STYLE.infoTitle]}>{props.title}</Text>
            </View>
          )
        }
      </View>
      {
        props.btn != null && (
          <View style={[STYLE.cardFooterEndWrap, STYLE.infoFooterEndWrap]}>
            {props.btn}
          </View>
        )
      }
    </View>
  );
};

export default InfoCard;
