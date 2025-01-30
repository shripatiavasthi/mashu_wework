import React from 'react';
import {Platform} from 'react-native';
import PushNotification from 'react-native-push-notification';
import PushNotificationIOS from '@react-native-community/push-notification-ios';
import messaging from '@react-native-firebase/messaging';
import {useNavigation} from '@react-navigation/native';

const configurePushNotifications = onNotificationClick => {
  PushNotification.configure({
    onRegister: function (token) {
      console.log('TOKEN:', token);
    },
    onNotification: function (notification) {
      console.log('NOTIFICATION:', notification);

      if (onNotificationClick) {
        onNotificationClick(notification);
      }

      // Required for iOS
      if (Platform.OS === 'ios') {
        notification.finish(PushNotificationIOS.FetchResult.NoData);
      }
    },
    // iOS-specific settings
    permissions: {
      alert: true,
      badge: true,
      sound: true,
    },
    popInitialNotification: true,
    requestPermissions: true,
  });

  // Create channel for Android
  if (Platform.OS === 'android') {
    PushNotification.createChannel(
      {
        channelId: 'test-channel',
        channelName: 'Test Channel',
        channelDescription: 'A test channel for local notifications',
        importance: 4,
        vibrate: true,
      },
      created => console.log(`Channel created: ${created}`),
    );
  }
};

export default function Notification() {
  const navigation = useNavigation();

  React.useEffect(() => {
    const handleForegroundNotification = async msg => {
      console.log('noti',msg)
      if (msg && msg.notification) {
        if (Platform.OS === 'ios') {
          PushNotificationIOS.addNotificationRequest({
            id: msg.messageId,
            title: msg.notification.title,
            body: msg.notification.body,
            sound: 'default',
          });
        } else {
          PushNotification.localNotification({
            channelId: 'test-channel',
            title: msg.notification.title,
            message: msg.notification.body,
            playSound: true,
            soundName: 'default',
            importance: 'high',
            vibrate: true,
          });
        }

        console.log(msg);
      }
    };

    const handleNotificationClick = notification => {
      const isIOS = Platform.OS === 'ios';
      if (isIOS || notification.foreground) {
        navigation.navigate('notify-details-screen', {
          item: {
            title: isIOS ? notification.title : notification.title,
            description: isIOS ? notification.body : notification.message,
            createdAt: isIOS ? notification.date : notification.date,
          },
          isRedirectFrom: 'notification-invoked',
        });
      }
    };

    configurePushNotifications(handleNotificationClick)

    const unsubscribe = messaging().onMessage(handleForegroundNotification);
    return () => {
      unsubscribe();
    };
  }, [navigation]);

  return null;
}
