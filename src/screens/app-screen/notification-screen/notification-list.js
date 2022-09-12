import React, {Component, useState, useContext, useEffect} from 'react';
import {
  View,
  SafeAreaView,
  Text,
  Image,
  ScrollView,
  StatusBar,
  useWindowDimensions,
  TouchableOpacity,
} from 'react-native';
import {Svg, Image as ImageSvg, SvgUri} from 'react-native-svg';
import {TextInput, Button, IconButton, Paragraph} from 'react-native-paper';
import RenderHTML from 'react-native-render-html';

// splash screen
// import SplashScreen from 'react-native-splash-screen';

// styles
import {COLORS} from '../../../assets/styles/imports/variables';
import {GLOBAL_STYLE} from '../../../assets/styles/global-style';
import {STYLE} from './style';

// images
import ArrowRightSvg from '../../../assets/images/imports/icons/arrow-right.svg';
import ArrowLeftSvg from '../../../assets/images/imports/icons/arrow-left.svg';

// components
import {MainHeader, FlatCard} from '../../../components/index';

// navigation
import NavigationService from '../../../navigation/navigation-service';

// redux
import {AuthContext} from '../../../redux/store';

// navigation

const NotificationListScreen = () => {
  const {width} = useWindowDimensions();
  const {dispatch} = useContext(AuthContext);
  const {loginState} = useContext(AuthContext);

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
        </View>
        <View style={[STYLE.notifyListWrap]}>
          {[0, 1, 2, 3, 4, 5].map((item, index) => {
            return (
              <TouchableOpacity
                activeOpacity={0.5}
                key={index}
                onPress={() => {
                  NavigationService.navigate('notify-details-screen', item);
                }}>
                <FlatCard
                  contentStyle={[
                    (item == 0 || item == 1) && STYLE.notifiyActive,
                  ]}
                  iconBtn={
                    <IconButton
                      icon={({color, size}) => (
                        <ArrowRightSvg width={size} height={size} />
                      )}
                      size={16}
                      onPress={() => {
                        NavigationService.navigate(
                          'notify-details-screen',
                          item,
                        );
                      }}
                    />
                  }
                  title={
                    <Text numberOfLines={2} style={[STYLE.notifyTitle]}>
                      Lorem Ipsum is simply dummy text...Lorem Ipsum is simply
                      dummy text...Lorem Ipsum is simply dummy text...
                    </Text>
                  }
                  subtitle={
                    <Paragraph style={[STYLE.notifySubTitle]}>
                      July 16, 2022. 10:00am
                    </Paragraph>
                  }
                  description={
                    <View style={{marginTop: -26}}>
                      <RenderHTML
                        contentWidth={width}
                        defaultTextProps={{numberOfLines: 3}}
                        source={{
                          html: "<p style='color: #585858; font-size: 14px; font-weight: 400; font-family: 'Poppins-Regular''>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>",
                        }}
                      />
                    </View>
                  }
                />
              </TouchableOpacity>
            );
          })}
        </View>
        <View style={{height: 100}}></View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default NotificationListScreen;
