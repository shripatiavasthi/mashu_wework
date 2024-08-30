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
  FlatList,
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
import NoNotificationIcon from '../../../assets/images/imports/icons/NoNotification.svg';

// components
import {MainHeader, FlatCard, Loader} from '../../../components/index';

// navigation
import NavigationService from '../../../navigation/navigation-service';

// redux
import {AuthContext} from '../../../redux/store';
import NOTIFICATION_API from '../../../utils/helper/API/NOTIFICATION_API';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {useHeader} from '../../../components/header/header-context';
import NotificationItem from './notification-item';
// navigation

const NotificationListScreen = () => {
  const {width} = useWindowDimensions();
  const {dispatch} = useContext(AuthContext);
  const {loginState} = useContext(AuthContext);
  const [notificationList, setNotificationList] = useState([]);
  const {setHeaderConfig} = useHeader();

  useFocusEffect(
    React.useCallback(() => {
      setHeaderConfig(prevConfig => ({
        ...prevConfig,
        showLogo: false,
        showBack: true,
        isDrawerOpen: true,
        showNotifyAction: false,
        showMenu: false,
        headerTitle: 'Notifications',
      }));
    }, [setHeaderConfig]),
  );
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = React.useCallback(() => {
    console.log('refresh start');
    setRefreshing(true);
    fetchNotifications();
  }, []);

  const navigation = useNavigation();

  const fetchNotifications = async () => {
    // setIsLoading(true);
    try {
      const res = await NOTIFICATION_API.NOTIFICATIONS(
        loginState.username,
        loginState.authToken,
      );

      let data = res.data;
      console.log('dat', data);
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

  const notifications = [
    {
      id: '1',
      title: 'Attention! Survey Test 1 is Expiring journey',
      description:
        'This is a friendly reminder that your Survey Test 1 is set to expire in just 2 days. Please take a moment to complete the survey before it expires.',
      time: '12:14 PM',
      date: 'Aug 21, 2024',
      isRead: false,
    },
    {
      id: '2',
      title: 'Complete Your Survey Test 2!',
      description:
        'Your Survey Test 2 is currently in a resume state, and we encourage you to complete it to share your valuable insights.',
      time: 'Aug 18',
      date: '',
      isRead: true,
    },
  ];

  const renderItem = ({item}) => (
    <NotificationItem
      title={item.title}
      description={item.description}
      time={item.time}
      date={item.date}
      isRead={item.isRead}
      onPress={() => navigation.navigate('notify-details-screen', {item})}
    />
  );

  return (
    <SafeAreaView style={[GLOBAL_STYLE.safeAreaView, GLOBAL_STYLE.bgColor]}>
      {/* <MainHeader
    statusBg={COLORS.whiteColor}
    barStyle={'dark-content'}
    homeAction={true}

    notificationList.length
  /> */}
      {!isLoading ? (
        <Loader />
      ) : (
        <View style={{flex: 1}}>
          {notifications.length > 0 ? (
            // <ScrollView
            //   style={[GLOBAL_STYLE.safeAreaView]}
            //   contentInsetAdjustmentBehavior="automatic"
            //   showsVerticalScrollIndicator={false}>
            //   <View style={[STYLE.notifyListWrap]}>
            //     {notificationList.map((item, index) => (
            //       <TouchableOpacity
            //         activeOpacity={0.5}
            //         key={index}
            //         onPress={() => {
            //           NavigationService.navigate('notify-details-screen', item);
            //         }}>
            //         <FlatCard
            //           iconBtn={
            //             <IconButton
            //               icon={({color, size}) => (
            //                 <ArrowRightSvg width={size} height={size} />
            //               )}
            //               size={16}
            //               onPress={() => {
            //                 NavigationService.navigate(
            //                   'notify-details-screen',
            //                   item,
            //                 );
            //               }}
            //             />
            //           }
            //           title={
            //             <Text numberOfLines={2} style={[STYLE.notifyTitle]}>
            //               {item.title}
            //             </Text>
            //           }
            //           subtitle={
            //             <Paragraph
            //               style={[STYLE.notifySubTitle, {marginTop: -12}]}>
            //               {moment
            //                 .tz(item.created_at, 'US/Mountain')
            //                 .format('MMM D, YYYY. h:mm a')}
            //             </Paragraph>
            //           }
            //           description={
            //             <View style={{marginTop: -26}}>
            //               <RenderHTML
            //                 tagsStyles={{
            //                   p: {
            //                     color: COLORS.blackColor,
            //                     margin: 0,
            //                   },
            //                 }}
            //                 contentWidth={width}
            //                 enableExperimentalMarginCollapsing
            //                 defaultTextProps={{numberOfLines: 3}}
            //                 source={{
            //                   html: item.description,
            //                 }}
            //               />
            //             </View>
            //           }
            //         />
            //       </TouchableOpacity>
            //     ))}
            //   </View>
            // </ScrollView>

            <FlatList
              data={notifications}
              renderItem={renderItem}
              keyExtractor={item => item.id}
              style={{flex: 1}}
              refreshControl={
                <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
              }
            />
          ) : (
            <View style={[STYLE.noNotificationContainer]}>
              <NoNotificationIcon />
              <Text style={[STYLE.notifySubTitle]}>No notifications yet</Text>
            </View>
          )}
        </View>
      )}
    </SafeAreaView>
  );
};

export default NotificationListScreen;

// moment.tz(item.created_at, 'US/Mountain').format('MMM D, YYYY. h:mm a')
