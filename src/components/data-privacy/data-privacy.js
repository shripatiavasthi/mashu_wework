import React, {useEffect, useContext, useState} from 'react';
import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  StatusBar,
  useWindowDimensions,
} from 'react-native';

// styles
import {STYLE} from './style';
import {COLORS} from '../../assets/styles/imports/variables';

// redux
import {AuthContext} from '../../redux/store';

// navigation
import NavigationService from '../../navigation/navigation-service';

// images
import ArrowRightSvg from '../../assets/images/imports/icons/arrow-right.svg';
import ArrowLeftSvg from '../../assets/images/imports/icons/arrow-left.svg';
import USER_API from '../../utils/helper/API/USER_API';
import Btn from '../buttons/btn';
import {GLOBAL_STYLE} from '../../assets/styles/global-style';
import {IconButton} from 'react-native-paper';
import {
  FONT_SIZE_20,
  FONT_SIZE_24,
} from '../../assets/styles/imports/typography';
import {useHeader} from '../header/header-context';
import {useFocusEffect} from '@react-navigation/native';
import RenderHTML from 'react-native-render-html';

const DataPrivacy = props => {
  const {dispatch} = useContext(AuthContext);
  const {loginState} = useContext(AuthContext);

  const [label, setLabel] = useState('');
  const [status, setStatus] = useState(null);

  const {setHeaderConfig} = useHeader();

  useFocusEffect(
    React.useCallback(() => {
      setHeaderConfig(prevConfig => ({
        ...prevConfig,
        showBack: true,
        showMenu: false,
        showLogo: false,
        headerTitle: 'Data Privacy',
      }));
    }, [setHeaderConfig]),
  );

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

  const {width} = useWindowDimensions();

  const description = `<p>We value building better workplaces and value data transparency
              and confidentiality. Thank you for using our app! We value you and
              will make every effort to protect your privacy and
              confidentiality. The only identifier that we collect in this
              application is your email.<br><br>Your direct supervisor will not have
              access to any data linked directly to you as this data will be
              managed by The University of Colorado Division of Hospital
              Medicine data and analytics team and will be kept confidential.
              This data is not used for Third-Party Advertising or Marketing
              Purposes.</p>`;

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
      {/* {status == true && (
        <MainHeader
          statusBg={COLORS.whiteColor}
          barStyle={'dark-content'}
          homeAction={true}
        />
      )} */}
      <ScrollView
        style={[GLOBAL_STYLE.safeAreaView]}
        contentInsetAdjustmentBehavior="automatic"
        showsVerticalScrollIndicator={false}>
        <View style={[GLOBAL_STYLE.container, {marginVertical: 0}]}>
          <View
            style={[
              STYLE.titleWrap,
              status != false && {marginVertical: 0, marginBottom: 14},
            ]}>
            {status != false && (
              <View
                style={{
                  marginTop: 10,
                  flexDirection: 'row',
                  alignItems: 'center',
                }}>
                {/* <IconButton
                  icon={({color, size}) => (
                    <ArrowLeftSvg width={size} height={size} color={color} />
                  )}
                  color={COLORS.blackColor}
                  size={24}
                  onPress={() => {
                    NavigationService.goBack();
                  }}
                /> */}
                <Text
                  style={[
                    STYLE.title,
                    status != false && {fontSize: FONT_SIZE_20},
                  ]}>
                  Welcome to GrittyWork!
                </Text>
              </View>
            )}
            {status == false && (
              <Text
                style={[
                  STYLE.title,
                  status == false && {fontSize: FONT_SIZE_24},
                ]}>
                Welcome to GrittyWork!
              </Text>
            )}
          </View>
          <View style={[STYLE.titleWelcomeWrap]}>
            <Text style={[STYLE.titleLight]}></Text>
            <RenderHTML
              contentWidth={width}
              source={{html: description}}
              tagsStyles={tagsStyles}
            />
          </View>
        </View>
        <View style={{height: 100}}></View>
      </ScrollView>

      {status == false && (
        <View style={[STYLE.btnWrap]}>
          <Btn
            label={label}
            mode="contained"
            color={COLORS.primaryColor}
            labelColor={COLORS.whiteColor}
            size="default"
            contentStyle={{
              flexDirection: 'row-reverse',
            }}
            icon={<ArrowRightSvg />}
            onPress={() => {
              updateDataUseStatus(loginState.authToken);
              dispatch({type: 'DATA_USE_STATUS', dataUseStatus: true});
            }}
          />
        </View>
      )}
    </SafeAreaView>
  );
};

const tagsStyles = {
  p: {
    margin: 0,
    padding: 0,
    fontSize: 15,
    lineHeight: 24,
    color: '#666666',
    fontFamily: 'lato',
  },
};

export default DataPrivacy;
