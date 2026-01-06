

import React, {useEffect} from 'react';
import {PermissionsAndroid, Platform} from 'react-native';
import notifee, {AndroidImportance, EventType} from '@notifee/react-native';
import messaging from '@react-native-firebase/messaging';
import {useNavigation} from '@react-navigation/native';

async function requestNotificationPermissions() {
  await messaging().requestPermission();

  if (Platform.OS === 'android' && Platform.Version >= 33) {
    await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
    );
  }

  if (Platform.OS === 'ios') {
    await notifee.requestPermission();
  }
}

async function ensureAndroidChannel() {
  if (Platform.OS !== 'android') {
    return;
  }

  await notifee.createChannel({
    id: 'default',
    name: 'Default',
    importance: AndroidImportance.HIGH,
  });
}

async function displayNotification(remoteMessage) {
  const {title, body} = remoteMessage.notification || {};

  await notifee.displayNotification({
    title,
    body,
    data: remoteMessage.data,
    android: {
      channelId: 'default',
      pressAction: {id: 'default'},
    },
    ios: {
      foregroundPresentationOptions: {
        alert: true,
        badge: true,
        sound: true,
      },
    },
  });
}

export default function Notification() {
  const navigation = useNavigation();

  useEffect(() => {
    const handleNotificationPress = notification => {
      navigation.navigate('notify-details-screen', {
        item: {
          title: notification?.title,
          description: notification?.body ?? notification?.data?.message,
          createdAt: notification?.data?.date,
        },
        isRedirectFrom: 'notification',
      });
    };

    const setupNotifications = async () => {
      try {
        await requestNotificationPermissions();
        await ensureAndroidChannel();
      } catch (err) {
        console.log('Notification permission setup failed', err);
      }
    };

    setupNotifications();

    const unsubscribeOnMessage = messaging().onMessage(async msg => {
      if (msg?.notification) {
        await displayNotification(msg);
      }
    });

    const unsubscribeForeground = notifee.onForegroundEvent(
      ({type, detail}) => {
        if (type === EventType.PRESS) {
          handleNotificationPress(detail.notification);
        }
      },
    );

    notifee.onBackgroundEvent(async ({type, detail}) => {
      if (type === EventType.PRESS) {
        handleNotificationPress(detail.notification);
      }
    });

    return () => {
      unsubscribeOnMessage();
      unsubscribeForeground();
    };
  }, [navigation]);

  return null;
}
