import React, {useEffect, useState, useContext} from 'react';
import {
  View,
  Image,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import {SvgUri} from 'react-native-svg';

import {IconButton, Text, Caption} from 'react-native-paper';

// styles
import {STYLE} from './style';
import {COLORS} from '../../assets/styles/imports/variables';

// images
import {GLOBAL_IMAGES, GLOBAL_ICON} from '../../assets/images/global-images';
import HomeSvg from '../../assets/images/imports/icons/home.svg';
import NotificationSvg from '../../assets/images/imports/icons/notification.svg';
import ProfileCircleSvg from '../../assets/images/imports/icons/profile-circle.svg';
import DataUseSvg from '../../assets/images/imports/icons/data-use-icon.svg';
import Menu from '../../assets/images/imports/icons/Menu.svg';
// components
import {SessionModal} from '../index';

// navigation
import {
  DrawerActions,
  useNavigation,
  useIsFocused,
} from '@react-navigation/native';
import NavigationService from '../../navigation/navigation-service';

// redux
import {AuthContext} from '../../redux/store';
import {removeData, storeData} from '../../utils/helper/localStorage';
import AsyncStorage from '@react-native-async-storage/async-storage';
import messaging from '@react-native-firebase/messaging';

const MainHeader = props => {
  const navigation = useNavigation();
  const isFocused = useIsFocused();
  const {loginState} = useContext(AuthContext);
  const {dispatch} = useContext(AuthContext);

  const [homeModal, setHomeModal] = useState(false);
  const [notificationModal, setNotificationModal] = useState(false);
  const [dataUseModal, setDataUseModal] = useState(false);
  const [logoutModal, setLogoutModal] = useState(false);
  const [isSurveyActive, setIsSurevyActive] = useState(props.inSurvey);

  const openDrawer = () => {
    navigation.dispatch(DrawerActions.openDrawer());
  };


  const saveStatusToStorage = async (key, value) => {
    try {
      await storeData(key, value);
      dispatch({type: 'UPDATE_BADGE_STATUS', badgeStatus: value});
      console.log(
        'Data set in local-storage & redux action has been dispatched!',
      );
    } catch (err) {
      console.log(err);
    }
  };

  // logout app
  const handleLogout = () => {
    setLogoutModal(false);

    const clearAll = async () => {
      try {
        await AsyncStorage.clear();
        await messaging()
          .deleteToken()
          .then(() => {
            console.log('Token Deleted.');
          });
      } catch (e) {
        // clear error
      }
      dispatch({
        type: 'LOGOUT',
        username: null,
        authToken: null,
        fcmToken: null,
        // permissions: false,
        inProgress: false,
        isCompleted: false,
        currentQuiz: 0,
        quizCount: 0,
        currentSurveyId: null,
        answerId: null,
        lastSubmittedSurvey: null,
        surveyLength: 20,
        cacheDataId: null,
        cacheSListDate: null,
        // steps: 0,
        // sleep: 0,
        notificationUpdate: null,
        badgeStatus: false,
        // userHealthId: null,
        resumeSurveyDate: null,
        fetchLastSubmitted: false,
        refreshFCMToken: !loginState.refreshFCMToken,
        dataUseStatus: false,
      });
      console.log('Done.');
    };

    clearAll();
  };

  // homeRedirect app
  const handleHomeRedirect = () => {
    if (isSurveyActive) {
      setHomeModal(true);
    } else {
      NavigationService.navigate('home-screen');
    }
  };

  // notificationRedirect app
  const handleNotificationRedirect = () => {
    if (isSurveyActive) {
      setNotificationModal(true);
    } else {
      saveStatusToStorage('@badgeStatus', false).then(res =>
        console.log('SUCCESS'),
      );
      NavigationService.navigate('notify-list-screen');
    }
  };

  // dataUseRedirect app
  const handleDataUseRedirect = () => {
    if (isSurveyActive) {
      setDataUseModal(true);
    } else {
      NavigationService.navigate('data-use-screen', {
        status: true,
        label: 'Back To The Home',
      });
    }
  };

  return (
    <React.Fragment>
      {isFocused && (
        <View
          style={{
            backgroundColor: props.statusBg,
            height: StatusBar.currentHeight,
          }}>
          <SafeAreaView>
            <StatusBar
              translucent
              backgroundColor={props.statusBg}
              barStyle={props.barStyle}
            />
          </SafeAreaView>
        </View>
      )}
      <View style={[STYLE.headerWrap]}>
        <View style={[STYLE.headerLogoWrap]}>
          <Image source={GLOBAL_IMAGES.logo} style={[STYLE.headerLogo]}></Image>
        </View>
        <View style={[STYLE.headerActionWrap]}>
          {props.homeAction && (
            <View style={[STYLE.notifyActionWrap]}>
              <View style={[STYLE.notifyBtnWrap]}>
                <IconButton
                  icon={({color, size}) => (
                    <HomeSvg width={size} height={size} />
                  )}
                  size={26}
                  onPress={() => handleHomeRedirect()}
                />
                <Text style={[STYLE.notifyBtnText]}>Home</Text>
              </View>
            </View>
          )}
          {props.notiyAction && (
            <View style={[STYLE.notifyActionWrap]}>
              <View style={[STYLE.notifyBtnWrap]}>
                <IconButton
                  icon={({color, size}) => (
                    <NotificationSvg width={size} height={size} />
                  )}
                  size={26}
                  onPress={() => {
                    handleNotificationRedirect();
                  }}
                />
                <Text style={[STYLE.notifyBtnText]}>Notifications</Text>
                {loginState.badgeStatus && (
                  <View style={[STYLE.notifyCountWrap]}>
                    {/* <Caption style={[STYLE.notifyCount]}>2</Caption> */}
                  </View>
                )}
              </View>
            </View>
          )}

          <View style={[STYLE.dataUseActionWrap]}>
            <View style={[STYLE.dataUseBtnWrap]}>
              <IconButton
                icon={({color, size}) => (
                  <DataUseSvg width={size} height={size} />
                )}
                size={26}
                onPress={() => handleDataUseRedirect()}
              />
              <Text style={[STYLE.dataUseBtnText]}>Data Use</Text>
            </View>
          </View>

          <View style={[STYLE.notifyActionWrap]}>
            <View style={[STYLE.logoutBtnWrap]}>
              <IconButton
                icon={({color, size}) => (
                  <ProfileCircleSvg width={size} height={size} />
                )}
                size={26}
                onPress={() => setLogoutModal(true)}
              />
              <Text style={[STYLE.notifyBtnText]}>Logout</Text>
            </View>
          </View>

          {/* menu */}

          <View style={[STYLE.notifyActionWrap]}>
            <View style={[STYLE.logoutBtnWrap]}>
              <IconButton
                icon={({color, size}) => <Menu width={size} height={size} />}
                size={26}
                onPress={openDrawer}
              />
            </View>
          </View>

          <SessionModal
            isModalOpen={homeModal}
            isModalClose={val => {
              setHomeModal(val);
            }}
            title="Do you want to go back to the home screen?"
            btnLeftLabel="No"
            btnRightLabel="Yes"
            isSingleBtn={false}
            btnLeftOnPress={() => {
              setHomeModal(false);
            }}
            btnRightOnPress={() => {
              setHomeModal(false);
              NavigationService.navigate('home-screen');
            }}
          />
          <SessionModal
            isModalOpen={notificationModal}
            isModalClose={val => {
              setNotificationModal(val);
            }}
            title="Do you want redirect in-between of survey to notifications screen?"
            btnLeftLabel="No"
            btnRightLabel="Yes"
            isSingleBtn={false}
            btnLeftOnPress={() => {
              setNotificationModal(false);
            }}
            btnRightOnPress={() => {
              setNotificationModal(false);
              NavigationService.navigate('notify-list-screen');
            }}
          />
          <SessionModal
            isModalOpen={dataUseModal}
            isModalClose={val => {
              setDataUseModal(val);
            }}
            title="Do you want redirect in-between of survey to data use screen?"
            btnLeftLabel="No"
            btnRightLabel="Yes"
            isSingleBtn={false}
            btnLeftOnPress={() => {
              setDataUseModal(false);
            }}
            btnRightOnPress={() => {
              setDataUseModal(false);
              NavigationService.navigate('data-use-screen', {
                status: true,
                label: 'Back To The Home',
              });
            }}
          />
          <SessionModal
            isModalOpen={logoutModal}
            isModalClose={val => {
              setLogoutModal(val);
            }}
            title="Are you sure want to logout?"
            btnLeftLabel="No"
            btnRightLabel="Yes"
            isSingleBtn={false}
            btnLeftOnPress={() => {
              setLogoutModal(false);
            }}
            btnRightOnPress={() => {
              handleLogout();
            }}
          />
        </View>
      </View>
    </React.Fragment>
  );
};

MainHeader.defaultProps = {
  homeAction: true,
  notiyAction: true,
  inSurvey: false,
};

export default MainHeader;
