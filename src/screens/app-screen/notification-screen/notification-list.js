import React, {Component, useState, useContext, useEffect} from 'react';
import {
  View,
  SafeAreaView,
  Text,
  Image,
  ScrollView,
  RefreshControl,
  useWindowDimensions,
  TouchableOpacity,
} from 'react-native';
import {Svg, Image as ImageSvg, SvgUri} from 'react-native-svg';
import {TextInput, Button, IconButton, Paragraph} from 'react-native-paper';
import RenderHTML from 'react-native-render-html';
import moment from 'moment-timezone';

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
import {MainHeader, FlatCard, Loader} from '../../../components/index';

// navigation
import NavigationService from '../../../navigation/navigation-service';

// redux
import {AuthContext} from '../../../redux/store';
import NOTIFICATION_API from '../../../utils/helper/API/NOTIFICATION_API';

// navigation

const NotificationListScreen = () => {
  const {width} = useWindowDimensions();
  const {dispatch} = useContext(AuthContext);
  const {loginState} = useContext(AuthContext);

  const [notificationList, setNotificationList] = useState([]);

  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = React.useCallback(() => {
    console.log('refresh start');
    setRefreshing(true);
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    // setIsLoading(true);
    try {
      const res = await NOTIFICATION_API.NOTIFICATIONS(
        loginState.username,
        loginState.authToken,
      );

      let data = res.data;
      console.log(data);
      if (data.status === 'success') {
        console.log(data?.list);
        setNotificationList(data?.list.reverse());
        setIsLoading(false);
        console.log('refresh end');
        setRefreshing(false);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, [loginState.notificationUpdate]);

  return (
    <SafeAreaView style={[GLOBAL_STYLE.safeAreaView, GLOBAL_STYLE.bgColor]}>
      {/* <MainHeader
        statusBg={COLORS.whiteColor}
        barStyle={'dark-content'}
        homeAction={true}
      /> */}
      {isLoading ? (
        <Loader />
      ) : (
        <ScrollView
          style={[GLOBAL_STYLE.safeAreaView]}
          contentInsetAdjustmentBehavior="automatic"
          showsVerticalScrollIndicator={false}
          // refreshControl={
          //   <RefreshControl
          //     refreshing={refreshing}
          //     onRefresh={() => {
          //       onRefresh();
          //     }}
          //   />
          // }
        >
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
              <Text style={[STYLE.title]}>Notifications</Text>
            </View>
          </View>
          <View style={[STYLE.notifyListWrap]}>
            {notificationList.length > 0 ? (
              notificationList != undefined &&
              notificationList.map((item, index) => {
                return (
                  <TouchableOpacity
                    activeOpacity={0.5}
                    key={index}
                    onPress={() => {
                      NavigationService.navigate('notify-details-screen', item);
                    }}>
                    <FlatCard
                      // contentStyle={[
                      //   // (item == 0 || item == 1) && STYLE.notifiyActive,
                      // ]}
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
                          {/* Lorem Ipsum is simply dummy text...Lorem Ipsum is simply
                          dummy text...Lorem Ipsum is simply dummy text... */}
                          {item.title}
                        </Text>
                      }
                      subtitle={
                        <Paragraph
                          style={[STYLE.notifySubTitle, {marginTop: -12}]}>
                          {/* July 16, 2022. 10:00am */}
                          {/* {moment(item.created_at).format(
                            'MMM D, YYYY. h:mm a',
                          )} */}
                          {moment
                            .tz(item.created_at, 'US/Mountain')
                            .format('MMM D, YYYY. h:mm a')}
                        </Paragraph>
                      }
                      description={
                        <View style={{marginTop: -26}}>
                          <RenderHTML
                            tagsStyles={{
                              p: {
                                color: COLORS.blackColor,
                                margin: 0,
                              },
                            }}
                            contentWidth={width}
                            enableExperimentalMarginCollapsing
                            defaultTextProps={{numberOfLines: 3}}
                            source={{
                              html: item.description,
                            }}
                          />
                        </View>
                      }
                    />
                  </TouchableOpacity>
                );
              })
            ) : (
              <View style={[STYLE.noNotificationContainer]}>
                <Text style={[STYLE.notifySubTitle]}>No Notifications.</Text>
              </View>
            )}
          </View>
          <View style={{height: 100}}></View>
        </ScrollView>
      )}
    </SafeAreaView>
  );
};

export default NotificationListScreen;
