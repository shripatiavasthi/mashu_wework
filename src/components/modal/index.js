import React, {Component} from 'react';
import {
  View,
  Modal,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Text,
  ScrollView
} from 'react-native';
import {IconButton} from 'react-native-paper';

// styles
import {COLORS} from '../../assets/styles/imports/variables';
import {STYLE} from './style';
import {GLOBAL_STYLE} from '../../assets/styles/global-style';

// images
import CloseSvg from '../../assets/images/imports/icons/close.svg';

// components
import {Btn} from '../index';

const SessionModal = props => {
  return (
    <Modal animationType="fade" transparent={true} visible={props.isModalOpen}>
      <ScrollView
        style={[GLOBAL_STYLE.safeAreaView, STYLE.scrollWrap]}
        contentInsetAdjustmentBehavior="automatic"
        showsVerticalScrollIndicator={true}
      >
        <TouchableOpacity
          activeOpacity={1}
          style={[STYLE.modalContainer]}
          // onPressOut={() => { isModalClose(!isModalOpen) }}
        >
          <TouchableWithoutFeedback>
            
              <View style={[STYLE.modalView]}>
                <View style={[STYLE.modalCloseWrap]}>
                  <IconButton
                    icon={({size}) => <CloseSvg width={size} height={size} />}
                    size={24}
                    onPress={() => {
                      props.isModalClose(!props.isModalOpen);
                    }}
                  />
                </View>
                <View style={[STYLE.modalContentWrap]}>
                  <View style={[STYLE.titleWrap]}>
                    <Text style={[STYLE.text]}>{props.title}</Text>
                    {props.description}
                  </View>
                </View>
                <View style={[STYLE.modalFooterWrap]}>
                  <View style={[STYLE.btnWrap]}>
                    {props.btnLeftLabel != null && (
                      <View
                        style={[
                          props.isSingleBtn
                            ? STYLE.btnFullWidth
                            : STYLE.btnHalfWidth,
                        ]}>
                        <Btn
                          label={props.btnLeftLabel}
                          mode="outlined"
                          color={COLORS.primaryColor}
                          labelColor={COLORS.primaryDarkColor}
                          size="medium"
                          onPress={() => {
                            props.btnLeftOnPress();
                          }}
                        />
                      </View>
                    )}
                    {props.btnRightLabel != null && (
                      <View
                        style={[
                          props.isSingleBtn
                            ? STYLE.btnFullWidth
                            : STYLE.btnHalfWidth,
                        ]}>
                        <Btn
                          label={props.btnRightLabel}
                          mode="contained"
                          color={COLORS.primaryColor}
                          labelColor={COLORS.whiteColor}
                          size="medium"
                          onPress={() => {
                            props.btnRightOnPress();
                          }}
                        />
                      </View>
                    )}
                  </View>
                </View>
              </View>
          </TouchableWithoutFeedback>
        </TouchableOpacity>
      </ScrollView>
    </Modal>
  );
};

export default SessionModal;
