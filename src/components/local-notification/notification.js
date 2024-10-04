import React from 'react';
import PushNotification from 'react-native-push-notification';
import messaging from '@react-native-firebase/messaging';
import {useNavigation} from '@react-navigation/native';
import PushNotificationIOS from '@react-native-community/push-notification-ios';


const configurePushNotifications = onNotificationClick => {
  PushNotification.configure({
    onNotification: function (notification) {
      console.log('NOTIFICATION:', notification);

      if (onNotificationClick) {
        onNotificationClick(notification);
      }
    },
    requestPermissions: true,
  });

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
};

export default function Notification() {
  const navigation = useNavigation();

  React.useEffect(() => {
    const handleForegroundNotification = async msg => {
      if (msg && msg.notification) {
        PushNotification.localNotification({
          channelId: 'test-channel',
          title: msg.notification.title,
          message: msg.notification.body,
          playSound: true,
          soundName: 'default',
          importance: 'high',
          vibrate: true,
        });

        console.log(msg);
      }
    };

    const handleNotificationClick = notification => {
      notification.foreground &&
        navigation.navigate('notify-details-screen', {
          item: {
            title: notification.title,
            description: notification.message,
            createdAt: notification.date,
          },
          isRedirectFrom: 'notification-invoked',
        });
    };

    configurePushNotifications(handleNotificationClick);

    const unsubscribe = messaging().onMessage(handleForegroundNotification);
    return () => {
      unsubscribe();
    };
  }, [navigation]);

  return null;
}
