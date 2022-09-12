import React, {Component} from 'react';
import {View} from 'react-native';

// styles
import {STYLE} from './style';

const Card = props => {
  return (
    <View style={[STYLE.cardWrap, STYLE.shadowColor, props.contentStyle]}>
      <View style={[STYLE.cardHeaderWrap]}>
        <View style={[STYLE.titleWrap]}>
          {props.title != null && props.title}
          {
            props.iconBtn != null && <View style={[STYLE.cardCloseBtn]}>{props.iconBtn}</View>
          }
        </View>
        {props.subtitle != null && props.subtitle}
      </View>
      {props.description && (
        <View style={[STYLE.cardContentWrap]}>
          {props.description != null && props.description}
        </View>
      )}
      <View style={[STYLE.cardFooterWrap]}>
        {props.footer != null && props.footer}
      </View>
    </View>
  );
};

const FlatCard = props => {
  return (
    <View style={[STYLE.flatCardWrap, props.contentStyle]}>
      <View style={[STYLE.flatCardHeaderWrap]}>
        <View style={[STYLE.titleWrap]}>
          {props.title != null && props.title}
          <View style={[STYLE.cardCloseBtn]}>{props.iconBtn}</View>
        </View>
        {props.subtitle != null && props.subtitle}
      </View>
      {props.description && (
        <View style={[STYLE.flatCardContentWrap]}>
          {props.description != null && props.description}
        </View>
      )}
      
      <View style={[STYLE.cardFooterWrap]}>
        {props.footer != null && props.footer}
      </View>
    </View>
  );
};

export {
  Card,
  FlatCard
};
