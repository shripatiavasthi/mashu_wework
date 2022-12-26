import React, {useEffect, useContext, useState} from 'react';
import {View, Text, SafeAreaView, ScrollView, StatusBar} from 'react-native';

// styles
import {STYLE} from './style';
import {COLORS} from '../../assets/styles/imports/variables';

// redux
import {AuthContext} from '../../redux/store';

// images
import ArrowRightSvg from '../../assets/images/imports/icons/arrow-right.svg';
import ArrowLeftSvg from '../../assets/images/imports/icons/arrow-left-white.svg';
import USER_API from '../../utils/helper/API/USER_API';
import Btn from '../buttons/btn';
import {useNavigation} from '@react-navigation/native';
import navigationService from '../../navigation/navigation-service';
import {GLOBAL_STYLE} from '../../assets/styles/global-style';
import MainHeader from '../header/main-header';

const DataPrivacy = props => {
  const {dispatch} = useContext(AuthContext);
  const {loginState} = useContext(AuthContext);

  const [label, setLabel] = useState('');
  const [status, setStatus] = useState(null);

  const updateDataUseStatus = async () => {
    try {
      const res = await USER_API.UPDATE_DATA_USE_STATUS(loginState.authToken);
      let data = res.data;

      console.log('updateDataUseStatus:', data);
      if (data.status === 'success') {
      } else {
      }
    } catch (error) {
      console.log('updateDataUseStatus Error:', error);
    }
  };

  useEffect(() => {
    if (props?.route?.params) {
      setLabel(props?.route?.params?.label);
      setStatus(props?.route?.params?.status);
    } else {
      setLabel(props.label);
      setStatus(props.status);
    }
    console.log('DataPrivacyProps', props);
  }, []);

  return (
    <SafeAreaView style={[GLOBAL_STYLE.safeAreaView, GLOBAL_STYLE.bgColor]}>
      {status == false && (
        <View
          style={{
            backgroundColor: COLORS.lightGreyColor,
            height: StatusBar.currentHeight,
          }}>
          <SafeAreaView>
            <StatusBar
              translucent
              backgroundColor={COLORS.lightGreyColor}
              barStyle={'dark-content'}
            />
          </SafeAreaView>
        </View>
      )}
      {status == true && (
        <MainHeader
          statusBg={COLORS.whiteColor}
          barStyle={'dark-content'}
          homeAction={true}
        />
      )}
      <ScrollView
        style={[GLOBAL_STYLE.safeAreaView]}
        contentInsetAdjustmentBehavior="automatic"
        showsVerticalScrollIndicator={false}>
        <View style={[GLOBAL_STYLE.container, STYLE.divider]}>
          <View style={[STYLE.titleWrap]}>
            <View style={[STYLE.titleWelcomeWrap]}>
              <Text style={[STYLE.title]}>Welcome to GrittyWork!</Text>
            </View>
          </View>
          <View style={[STYLE.titleWelcomeWrap]}>
            <Text style={[STYLE.titleLight]}>
              We value building better workplaces and value data transparency
              and confidentiality. Thank you for using our app! We value you and
              will make every effort to protect your privacy and
              confidentiality. The only identifier that we collect in this
              application is your email. Your direct supervisor will not have
              access to any data linked directly to you as this data will be
              managed by The University of Colorado Division of Hospital
              Medicine data and analytics team and will be kept confidential.
              This data is not used for Third-Party Advertising or Marketing
              Purposes.
            </Text>
          </View>
        </View>
        <View style={{height: 100}}></View>
      </ScrollView>

      <View style={[STYLE.btnWrap]}>
        <Btn
          label={label}
          mode="contained"
          color={COLORS.primaryColor}
          labelColor={COLORS.whiteColor}
          size="default"
          contentStyle={{
            flexDirection: status == true ? 'row' : 'row-reverse',
          }}
          icon={status == true ? <ArrowLeftSvg /> : <ArrowRightSvg />}
          onPress={() => {
            if (status == false) {
              updateDataUseStatus(loginState.authToken);
              dispatch({type: 'DATA_USE_STATUS', dataUseStatus: true});
            } else {
              console.log('Acknowledged!');
              navigationService.navigate('home-screen');
            }
          }}
        />
      </View>
    </SafeAreaView>
  );
};

export default DataPrivacy;
