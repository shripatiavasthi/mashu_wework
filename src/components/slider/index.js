import React, {useCallback, useEffect, useState} from 'react';
import {View, Text} from 'react-native';
import Slider from 'rn-range-slider';

// assets
import {COLORS} from '../../assets/styles/imports/variables';
import {
  FONT_REGULAR,
  FONT_SIZE_16,
} from '../../assets/styles/imports/typography';

import Thumb from './thumb';
import Rail from './rail';
import RailSelected from './rail-selected';
import Notch from './notch';
import Label from './label';

import {STYLE} from './style';
import Btn from '../buttons/btn';

const RangeSlider = props => {
  const [rangeDisabled, setRangeDisabled] = useState(true);
  const [low, setLow] = useState(1);
  const [high, setHigh] = useState(21);
  const [min, setMin] = useState(props.min);
  const [max, setMax] = useState(props.max);
  const [floatingLabel, setFloatingLabel] = useState(false);
  const [thumbStatus, setThumbStatus] = useState(false);
  const [selectedValue, setSelectedValue] = useState(props.value);
  const [isUserInteraction, setIsUserInteraction] = useState(false); // Track user interaction

  const renderThumb = useCallback(
    () => <Thumb status={thumbStatus} />,
    [thumbStatus],
  );
  const renderRail = useCallback(() => <Rail />, []);
  const renderRailSelected = useCallback(() => <RailSelected />, []);
  const renderLabel = useCallback(value => <Label text={value} />, []);
  const renderNotch = useCallback(() => <Notch />, []);

  useEffect(() => {
    if (props.value) {
      setSelectedValue(props.value);
    }
  }, [props.value]);

  const handleValueChange = useCallback(
    (low, high) => {
      // Only log if the user has interacted with the slider
      setLow(low);
      setHigh(high);
      setSelectedValue(low);

      // Log values after user interaction
      if (isUserInteraction) {
        console.log(low, high, isUserInteraction, 'after value');
        props.onChange(low, high);
      }
    },
    [low, high, selectedValue] // Remove isUserInteraction from the dependencies
  );

  const handleOnSliderTouchStart = useCallback((low, high) => {
    console.log('low >>>', low, 'high >>>', high);
    setThumbStatus(true);
    setIsUserInteraction(true); // Mark that the user has interacted
    props.onTouch(true);
  }, []);

  return (
    <View style={STYLE.sliderWrap}>
      <Slider
        style={STYLE.slider}
        min={min}
        max={max}
        step={1}
        low={selectedValue}
        disableRange={rangeDisabled}
        floatingLabel={floatingLabel}
        renderThumb={() => renderThumb(false)}
        renderRail={renderRail}
        renderRailSelected={renderRailSelected}
        // renderLabel={renderLabel}
        renderNotch={renderNotch}
        onValueChanged={handleValueChange}
        onSliderTouchStart={handleOnSliderTouchStart}
      />
      <View style={STYLE.sliderTextWrap}>
        <View style={STYLE.sliderTextDetails}>
          {/* <Text style={[STYLE.labelText]}>{min}</Text> */}
          <Text
            style={[STYLE.sliderSubTextText, STYLE.sliderSubTextLeft]}
            numberOfLines={1}>
            {props.minLabel}
          </Text>
        </View>
        <View style={STYLE.sliderTextDetails}>
          {/* <Text style={[STYLE.labelText, {textAlign: 'right'}]}>{max}</Text> */}
          <Text
            style={[STYLE.sliderSubTextText, STYLE.sliderSubTextRight]}
            numberOfLines={1}>
            {props.maxLabel}
          </Text>
        </View>
      </View>
    </View>
  );
};

RangeSlider.defaultProps = {
  min: '',
  max: '',
  minLabel: '',
  maxLabel: '',
  onChange: () => {},
  value: '',
};

export default RangeSlider;
