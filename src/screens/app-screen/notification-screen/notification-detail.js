import React, {Component, useState, useContext, useEffect} from 'react';
import {
  View,
  SafeAreaView,
  Text,
  ScrollView,
  useWindowDimensions,
} from 'react-native';
import {Paragraph, IconButton} from 'react-native-paper';
import RenderHTML from 'react-native-render-html';
import moment from 'moment';

// splash screen
// import SplashScreen from 'react-native-splash-screen';

// styles
import {COLORS} from '../../../assets/styles/imports/variables';
import {GLOBAL_STYLE} from '../../../assets/styles/global-style';
import {STYLE} from './style';

// images
import ArrowLeftSvg from '../../../assets/images/imports/icons/arrow-left.svg';

// components
import {
  Btn,
  RadioList,
  Loader,
  MainHeader,
  Card,
} from '../../../components/index';

// navigation
import NavigationService from '../../../navigation/navigation-service';

// redux
import {AuthContext} from '../../../redux/store';

// navigation
import {useIsFocused} from '@react-navigation/native';

const NotificationDetailsScreen = props => {
  const {width} = useWindowDimensions();
  const {dispatch} = useContext(AuthContext);
  const {loginState} = useContext(AuthContext);

  let data = props.route.params;
  useEffect(() => {}, []);

  return (
    <SafeAreaView style={[GLOBAL_STYLE.safeAreaView, GLOBAL_STYLE.bgColor]}>
      <MainHeader
        statusBg={COLORS.whiteColor}
        barStyle={'dark-content'}
        homeAction={true}
      />
      <ScrollView
        style={[GLOBAL_STYLE.safeAreaView]}
        contentInsetAdjustmentBehavior="automatic"
        showsVerticalScrollIndicator={false}>
        <View style={[GLOBAL_STYLE.container]}>
          <View style={[STYLE.titleWrap]}>
            <IconButton
              icon={({color, size}) => (
                <ArrowLeftSvg width={size} height={size} color={color} />
              )}
              color={COLORS.blackColor}
              size={24}
              onPress={() => {
                NavigationService.goBack();
              }}
            />
            <Text style={[STYLE.title]}>Notification</Text>
          </View>
          <View style={[STYLE.notifyListWrap]}>
            <Card
              contentStyle={STYLE.flatCardWrap}
              title={
                <Text
                  numberOfLines={2}
                  style={[STYLE.notifyTitle, {width: '100%'}]}>
                  {/* Lorem Ipsum is simply dummy text...Lorem Ipsum is simply dummy
                  text...Lorem Ipsum is simply dummy text... */}
                  {data.title}
                </Text>
              }
              subtitle={
                <Paragraph style={[STYLE.notifySubTitle]}>
                  {/* July 16, 2022. 10:00am */}{' '}
                  {moment(data.created_at).format('MMM D, YYYY. h:mm a')}
                </Paragraph>
              }
              description={
                <View style={{marginTop: -8}}>
                  <RenderHTML
                    contentWidth={width}
                    defaultTextProps={{numberOfLines: 3}}
                    source={{
                      html: data.description,
                    }}
                  />
                </View>
              }
            />
          </View>
        </View>
        <View style={{height: 100}}></View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default NotificationDetailsScreen;
