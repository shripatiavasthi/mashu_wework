import React, {useContext, useEffect, useState} from 'react';
import {
  View,
  Image,
  StatusBar,
  SafeAreaView,
  TouchableHighlight,
  TouchableOpacity,
} from 'react-native';
import {IconButton, Text, Caption} from 'react-native-paper';
import {useNavigation, useIsFocused} from '@react-navigation/native';
import {STYLE} from './style';
import {GLOBAL_IMAGES, GLOBAL_ICON} from '../../assets/images/global-images';
import HomeSvg from '../../assets/images/imports/icons/home.svg';
import NotificationSvg from '../../assets/images/imports/icons/Bellicon.svg';
import ProfileCircleSvg from '../../assets/images/imports/icons/profile-circle.svg';
import Back from '../../assets/images/imports/icons/BackCircle.svg';
import Menu from '../../assets/images/imports/icons/Menu.svg';
import BackIcon from '../../assets/images/imports/icons/Back.svg';
import {SessionModal} from '../index';
import NavigationService from '../../navigation/navigation-service';
import messaging from '@react-native-firebase/messaging';

import {useHeader} from './header-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {AuthContext} from '../../redux/store';
import ConfirmationDialog from '../modal/confirm-model';

const MainHeader = React.memo(() => {
  const navigation = useNavigation();
  const isFocused = useIsFocused();
  const {loginState} = useContext(AuthContext);
  const {dispatch} = useContext(AuthContext);

  const {headerConfig} = useHeader();

  const [homeModal, setHomeModal] = useState(false);
  const [notificationModal, setNotificationModal] = useState(false);
  const [drawerUseModel, setDrawerUseModel] = useState(false);
  const [logoutModal, setLogoutModal] = useState(false);

  const closeDrawer = () => NavigationService.goBack();
  const openDrawer = () => {
    if (headerConfig.inSurvey) {
      setDrawerUseModel(true);
    } else {
      NavigationService.navigate('Drawer');
    }
  };

  // useEffect(() => {
  //   if (headerConfig.inSurvey) {
  //     const previousRouteName =
  //       navigation.getState().routes[navigation.getState().index - 1]?.name;
  //     if (previousRouteName === 'home-screen') {
  //       setHomeModal(true);
  //     }
  //   }
  // }, [headerConfig.inSurvey, navigation]);
  const handleHomeRedirect = () => {
    if (headerConfig.inSurvey) {
      setHomeModal(true);
    } else {
      NavigationService.navigate('home-screen');
    }
  };

  const handleNotificationRedirect = () => {
    if (headerConfig.inSurvey) {
      setNotificationModal(true);
    } else {
      NavigationService.navigate('notify-list-screen');
    }
  };

  const handleDataUseRedirect = () => {
    if (headerConfig.inSurvey) {
      setDrawerUseModel(true);
    } else {
      NavigationService.navigate('data-use-screen', {
        status: true,
        label: 'Back To The Home',
      });
    }
  };

  const handleBack = () => NavigationService.goBack();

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

  const handledelete = () => {};

  return (
    headerConfig.headerShown && (
      <React.Fragment>
        {isFocused && (
          <View
            style={{
              backgroundColor: headerConfig.statusBg,
              height: StatusBar.currentHeight,
            }}>
            <SafeAreaView>
              <StatusBar
                translucent
                backgroundColor={headerConfig.statusBg}
                barStyle={headerConfig.barStyle}
              />
            </SafeAreaView>
          </View>
        )}

        <View
          style={[
            STYLE.headerWrap,
            {borderBottomColor: headerConfig.headerBottomBorderColor},
          ]}>
          <View style={[STYLE.headerLogoWrap]}>
            {headerConfig.showLogo && (
              <TouchableOpacity onPress={handleHomeRedirect}>
                <Image source={GLOBAL_IMAGES.logo} style={[STYLE.headerLogo]} />
              </TouchableOpacity>
            )}
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              {headerConfig.showBack && (
                <Back
                  icon={({color, size}) => (
                    <HomeSvg width={size} height={size} />
                  )}
                  size={24}
                  onPress={handleBack}
                />
              )}
              {headerConfig.headerTitle.length > 1 && (
                <Text
                  style={{
                    fontSize: 16,
                    fontWeight: '600',
                    fontFamily: 'lato',
                    color: '#414241',
                    marginLeft: 10,
                  }}>
                  {headerConfig.headerTitle}
                </Text>
              )}
            </View>
          </View>

          <View style={[STYLE.headerActionWrap]}>
            {headerConfig.showHomeAction && (
              <View style={[STYLE.notifyActionWrap]}>
                <View style={[STYLE.notifyBtnWrap]}>
                  <IconButton
                    icon={({color, size}) => (
                      <HomeSvg width={size} height={size} />
                    )}
                    size={26}
                    onPress={handleHomeRedirect}
                  />
                  <Text style={[STYLE.notifyBtnText]}>Home</Text>
                </View>
              </View>
            )}
            {headerConfig.showNotifyAction && (
              <View style={[STYLE.notifyActionWrap]}>
                <View style={[STYLE.notifyBtnWrap]}>
                  <IconButton
                    icon={({color, size}) => (
                      <NotificationSvg width={size} height={size} />
                    )}
                    size={26}
                    onPress={handleNotificationRedirect}
                  />
                </View>
              </View>
            )}
            {/* <View style={[STYLE.dataUseActionWrap]}>
            <View style={[STYLE.dataUseBtnWrap]}>
              <IconButton
                icon={({color, size}) => (
                  <DataUseSvg width={size} height={size} />
                )}
                size={26}
                onPress={handleDataUseRedirect}
              />
              <Text style={[STYLE.dataUseBtnText]}>Data Use</Text>
            </View>
          </View> */}

            {/* <View style={[STYLE.notifyActionWrap]}>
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
          </View> */}

            {headerConfig.showMenu && (
              <View style={[STYLE.notifyActionWrap]}>
                <View style={[STYLE.logoutBtnWrap]}>
                  {headerConfig.isDrawerOpen && (
                    <IconButton
                      icon={({color, size}) => (
                        <BackIcon width={size} height={size} />
                      )}
                      size={26}
                      onPress={closeDrawer}
                    />
                  )}

                  {!headerConfig.isDrawerOpen && (
                    <IconButton
                      icon={({color, size}) => (
                        <Menu width={size} height={size} />
                      )}
                      size={26}
                      onPress={openDrawer}
                    />
                  )}
                </View>
              </View>
            )}

            {/* Modals */}
            <SessionModal
              isModalOpen={homeModal}
              isModalClose={val => setHomeModal(val)}
              title="Do you want to go back to the home screen?"
              btnLeftLabel="No"
              btnRightLabel="Yes"
              isSingleBtn={false}
              btnLeftOnPress={() => setHomeModal(false)}
              btnRightOnPress={() => {
                setHomeModal(false);
                NavigationService.navigate('home-screen');
              }}
            />
            <SessionModal
              isModalOpen={notificationModal}
              isModalClose={val => setNotificationModal(val)}
              title="Do you want redirect in-between of survey to notifications screen?"
              btnLeftLabel="No"
              btnRightLabel="Yes"
              isSingleBtn={false}
              btnLeftOnPress={() => setNotificationModal(false)}
              btnRightOnPress={() => {
                setNotificationModal(false);
                NavigationService.navigate('notify-list-screen');
              }}
            />
            <SessionModal
              isModalOpen={drawerUseModel}
              isModalClose={val => setDrawerUseModel(val)}
              title="Do you want redirect in-between of survey to side navigation screens?"
              btnLeftLabel="No"
              btnRightLabel="Yes"
              isSingleBtn={false}
              btnLeftOnPress={() => setDrawerUseModel(false)}
              btnRightOnPress={() => {
                setDrawerUseModel(false);
                NavigationService.navigate('Drawer', {
                  status: true,
                  label: 'Back To The Home',
                });
              }}
            />
            {/* <SessionModal
            isModalOpen={''}
            isModalClose={val => setLogoutModal(val)}
            title="Are you sure want to logout?"
            btnLeftLabel="No"
            btnRightLabel="Yes"
            isSingleBtn={false}
            btnLeftOnPress={() => setLogoutModal(false)}
            btnRightOnPress={handleLogout}
          /> */}
          </View>
        </View>
      </React.Fragment>
    )
  );
});

export default MainHeader;
