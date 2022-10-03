import React, {useCallback, useState, useEffect} from 'react';
import {View, Text, Animated, Image} from 'react-native';


// assets

// images
import ArrowDownSvg from '../../assets/images/imports/icons/down-arrow.svg';


// style
import {STYLE} from './style';

const ScrollDownIndicator = (props) => {

  const animated = new Animated.Value(6);
  const animated1 = new Animated.Value(-6);
  const duration = 500;

  const _start = () => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(animated, {
          toValue: 12,
          duration: duration,
          useNativeDriver: true,
        }),
        Animated.timing(animated, {
          toValue: 6,
          duration: duration,
          useNativeDriver: true,
        }),
      ]),
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(animated1, {
          toValue: 0,
          duration: duration,
          useNativeDriver: true,
        }),
        Animated.timing(animated1, {
          toValue: -6,
          duration: duration,
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }

  const _stop = () => {
    animated.stopAnimation(({ value }) =>{
      console.log("--")
    })
    animated1.stopAnimation(({ value }) =>{
      console.log("--")
    })
  }

  useEffect(() => {
    console.log("update")
    // _start()
    console.log(props.trigger, "props.trigger")
    if(props.trigger) {
      console.log("props.trigger start animation----")
      _start()
    } else {
      console.log("props.trigger stop animation----")
      _stop()
    }
  }, [animated, animated1]);


  return (
    <View style={[STYLE.btnWrap]}>
      {/* <Animated.View style={[{transform: [{translateY: animated}]}]}> */}
        <ArrowDownSvg style={[STYLE.thumbImg]}/>
        <ArrowDownSvg style={[STYLE.thumbImg , {marginTop: -12}]}/>
      {/* </Animated.View> */}
      {/* <Animated.View style={[{transform: [{translateY: animated1}]}]}>
        <ArrowDownSvg style={[STYLE.thumbImg]}/>
      </Animated.View> */}
    </View>
  );
};

ScrollDownIndicator.defaultProps = {
};

export default ScrollDownIndicator;
