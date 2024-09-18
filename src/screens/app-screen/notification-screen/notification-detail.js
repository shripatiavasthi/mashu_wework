// import React, {Component, useState, useContext, useEffect} from 'react';
// import {
//   View,
//   SafeAreaView,
//   Text,
//   ScrollView,
//   useWindowDimensions,
// } from 'react-native';
// import {Paragraph, IconButton} from 'react-native-paper';
// import RenderHTML from 'react-native-render-html';
// import moment from 'moment-timezone';

// // splash screen
// // import SplashScreen from 'react-native-splash-screen';

// // styles
// import {COLORS} from '../../../assets/styles/imports/variables';
// import {GLOBAL_STYLE} from '../../../assets/styles/global-style';
// import {STYLE} from './style';

// // images
// import ArrowLeftSvg from '../../../assets/images/imports/icons/arrow-left.svg';

// // components
// import {
//   Btn,
//   RadioList,
//   Loader,
//   MainHeader,
//   Card,
// } from '../../../components/index';

// // navigation
// import NavigationService from '../../../navigation/navigation-service';

// // redux
// import {AuthContext} from '../../../redux/store';

// // navigation
// import {useIsFocused} from '@react-navigation/native';

// // utils
// import NOTIFICATION_API from '../../../utils/helper/API/NOTIFICATION_API';

// const NotificationDetailsScreen = props => {
//   const {width} = useWindowDimensions();
//   const {dispatch} = useContext(AuthContext);
//   const {loginState} = useContext(AuthContext);

//   const [isLoading, setIsLoading] = useState(true);

//   const [notification, setNotification] = useState({});

//   const fetchData = async (notificationId, userId) => {
//     console.log(
//       'notificationId',
//       notificationId,
//       'userId',
//       userId,
//       'from fetchdata function',
//     );
//     try {
//       const res = await NOTIFICATION_API.NOTIFICATIONS_DETAILS(
//         notificationId,
//         userId,
//         loginState.authToken,
//       );

//       let data = res.data;
//       if (data.status === 'success') {
//         console.log('FROM NDS', res.data);
//         setNotification(data.notification);
//         setIsLoading(false);
//       }
//     } catch (error) {
//       console.log('Error while fetching notification', error);
//     }
//   };

//   useEffect(() => {
//     console.log(props.route.params, 'props.route.params test');
//     if (props.route.params.isRedirectFrom == 'notification-invoked') {
//       let notifId = props.route.params.data.data.notificationId;
//       let userId = props.route.params.data.data.id;
//       console.log('api call for details');
//       setIsLoading(true);
//       fetchData(notifId, userId);
//     } else {
//       console.log('no api call for details');
//       const _data = props.route.params;
//       console.log(_data);
//       setNotification(_data);
//       setIsLoading(false);
//     }
//   }, []);

//   return (
//     <SafeAreaView style={[GLOBAL_STYLE.safeAreaView, GLOBAL_STYLE.bgColor]}>
//       {/* <MainHeader
//         statusBg={COLORS.whiteColor}
//         barStyle={'dark-content'}
//         homeAction={true}
//       /> */}

//       {isLoading ? (
//         <Loader />
//       ) : (
//         <ScrollView
//           style={[GLOBAL_STYLE.safeAreaView]}
//           contentInsetAdjustmentBehavior="automatic"
//           showsVerticalScrollIndicator={false}>
//           <View style={[GLOBAL_STYLE.container]}>
//             <View style={[STYLE.titleWrap]}>
//               <IconButton
//                 icon={({color, size}) => (
//                   <ArrowLeftSvg width={size} height={size} color={color} />
//                 )}
//                 color={COLORS.blackColor}
//                 size={24}
//                 onPress={() => {
//                   NavigationService.goBack();
//                 }}
//               />
//               <Text style={[STYLE.title]}>Notification Detail</Text>
//             </View>
//             <View style={[STYLE.notifyListWrap]}>
//               <Card
//                 contentStyle={STYLE.flatCardWrap}
//                 title={
//                   <Text
//                     numberOfLines={2}
//                     style={[STYLE.notifyTitle, {width: '100%'}]}>
//                     {/* Lorem Ipsum is simply dummy text...Lorem Ipsum is simply dummy
//                   text...Lorem Ipsum is simply dummy text... */}
//                     {notification.title}
//                   </Text>
//                 }
//                 subtitle={
//                   <Paragraph style={[STYLE.notifySubTitle]}>
//                     {/* July 16, 2022. 10:00am */}
//                     {/* {moment(notification.created_at).format(
//                       'MMM D, YYYY. h:mm a',
//                     )} */}
//                     {moment
//                       .tz(notification.created_at, 'US/Mountain')
//                       .format('MMM D, YYYY. h:mm a')}
//                   </Paragraph>
//                 }
//                 description={
//                   <View style={{marginTop: -8}}>
//                     <RenderHTML
//                       tagsStyles={{p: {color: COLORS.blackColor, margin: 0}}}
//                       contentWidth={width}
//                       // defaultTextProps={{numberOfLines: 3}}
//                       source={{
//                         html: notification.description,
//                       }}
//                     />
//                   </View>
//                 }
//               />
//             </View>
//           </View>
//           <View style={{height: 100}}></View>
//         </ScrollView>
//       )}
//     </SafeAreaView>
//   );
// };

// export default NotificationDetailsScreen;

// NotificationDetail.js
import {useFocusEffect} from '@react-navigation/native';
import React, {useMemo} from 'react';
import {View, Text, StyleSheet, useWindowDimensions} from 'react-native';
import {useHeader} from '../../../components/header/header-context';
import moment from 'moment/moment';
import RenderHTML from 'react-native-render-html';

const NotificationDetail = ({route}) => {
  const {width} = useWindowDimensions();
  const {item} = route.params;
  const {setHeaderConfig} = useHeader();
  console.log('noti received.............', item);

  useFocusEffect(
    React.useCallback(() => {
      setHeaderConfig(prevConfig => ({
        ...prevConfig,
        showLogo: false,
        showBack: true,
        showNotifyAction: false,
        showMenu: false,
        headerTitle: 'Notification Detail',
      }));
    }, [setHeaderConfig]),
  );

  const formattedDate = useMemo(() => {
    return moment
      .tz(item?.createdAt, 'US/Mountain')
      .format('MMM D, YYYY  hh:mm A');
  }, [item?.createdAt]);

  const tagsStyles = useMemo(
    () => ({
      p: {
        margin: 0,
        padding: 0,
        fontSize: 15,
        lineHeight: 24,
        color: '#666666',
        fontFamily: 'lato',
      },
    }),
    [],
  );
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{item?.title}</Text>
      <Text style={styles.date}>{formattedDate}</Text>
      <RenderHTML
        contentWidth={width}
        source={{html: item?.description}}
        tagsStyles={tagsStyles}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 18,
    backgroundColor: 'white',
  },
  title: {
    fontWeight: '700',
    fontSize: 18,
    fontFamily: 'lato',
    color: '#414241',
  },
  date: {
    color: '#414241',
    fontFamily: 'lato',
    fontSize: 13,
    paddingVertical: 20,
  },
  description: {
    fontSize: 16,
    fontFamily: 'lato',
    color: '#666666',
    lineHeight: 24,
  },
});

export default NotificationDetail;
