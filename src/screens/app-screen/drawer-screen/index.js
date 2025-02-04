import {StyleSheet, Text, View} from 'react-native';
import React, {useContext, useEffect, useState} from 'react';
import ProfileHeader from './profile-header';
import MenuItem from './menu-item';
import EyeLensIcon from '../../../assets/images/imports/icons/eyelens.svg';
import Delete from '../../../assets/images/imports/icons/delete.svg';
import Power from '../../../assets/images/imports/icons/power.svg';
import CircleTick from '../../../assets/images/imports/icons/circletick.svg';
import navigationService from '../../../navigation/navigation-service';
import {useHeader} from '../../../components/header/header-context';
import {useFocusEffect} from '@react-navigation/native';
import ConfirmationDialog from '../../../components/modal/confirm-model';
import {AuthContext} from '../../../redux/store';
import AsyncStorage from '@react-native-async-storage/async-storage';
import messaging from '@react-native-firebase/messaging';
import USER_API from '../../../utils/helper/API/USER_API';

const DrawerScreen = () => {
  const [logoutModal, setLogoutModal] = useState(false);
  const [deleteModal, setDeleteModel] = useState(false);
  const {setHeaderConfig} = useHeader();
  const {loginState} = useContext(AuthContext);
  const {dispatch} = useContext(AuthContext);

  useFocusEffect(
    React.useCallback(() => {
      setHeaderConfig(prevConfig => ({
        ...prevConfig,
        showLogo: true,
        showBack: false,
        isDrawerOpen: true,
        showNotifyAction: false,
        showMenu: true,
        headerTitle: '',
      }));
    }, [setHeaderConfig]),
  );

  const handleDataUsePress = () => {
    navigationService.navigate('data-use-screen');
  };

  const handleCompletedSurveysPress = () => {
    navigationService.navigate('completed-survey-list-screen');
  };

  const handleLogoutPress = () => {
    setLogoutModal(true);
  };

  const handleDeleteAccountPress = () => {
    setDeleteModel(true);
  };

  const handledelete = async () => {
    const authToken = loginState.authToken;

    try {
      const response = await USER_API.DELETE_PROFILE(authToken);

      if (response.status === 200) {
        console.log('Profile deleted successfully:', response.data);
        dispatch({
          type: 'LOGOUT',
          username: null,
          authToken: null,
          fcmToken: null,
          inProgress: false,
          isCompleted: false,
          currentQuiz: 0,
          quizCount: 0,
          currentSurveyId: null,
          answerId: null,
          lastSubmittedSurvey: null,
          cacheDataId: null,
          cacheSListDate: null,
          notificationUpdate: null,
          badgeStatus: false,
          resumeSurveyDate: null,
          fetchLastSubmitted: false,
          refreshFCMToken: !loginState.refreshFCMToken,
          dataUseStatus: false,
        });

        Promise.all([AsyncStorage.clear(), messaging().deleteToken()])
          .then(() => {
            console.log('Logout operations completed.');
          })
          .catch(e => {
            console.error('Error during logout operations:', e);
          });
      } else {
        console.log(
          'Failed to delete profile:',
          response.status,
          response.data,
        );
      }
    } catch (error) {
      console.error('Error while deleting profile:', error);
    }
  };

  const handleLogout = () => {
    setLogoutModal(false);

    // Immediately dispatch the logout action
    dispatch({
      type: 'LOGOUT',
      username: null,
      authToken: null,
      fcmToken: null,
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
      notificationUpdate: null,
      badgeStatus: false,
      resumeSurveyDate: null,
      fetchLastSubmitted: false,
      refreshFCMToken: !loginState.refreshFCMToken,
      dataUseStatus: false,
    });

    // Run async operations in parallel
    Promise.all([AsyncStorage.clear(), messaging().deleteToken()])
      .then(() => {
        console.log('Logout operations completed.');
      })
      .catch(e => {
        console.error('Error during logout operations:', e);
      });
  };

  console.log(loginState);
  return (
    <View style={styles.container}>
      <ProfileHeader name={loginState.username} email={loginState.email} />

      <MenuItem
        Lefticon={<EyeLensIcon width={24} height={24} />}
        title="Data Privacy"
        isRightIcon={true}
        onPress={handleDataUsePress}
      />
      <MenuItem
        Lefticon={<CircleTick width={24} height={24} />}
        title="Completed Surveys"
        isRightIcon={true}
        isBorder={true}
        onPress={handleCompletedSurveysPress}
      />

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Profile</Text>
      </View>

      <MenuItem
        Lefticon={<Power width={24} height={24} />}
        title="Logout"
        onPress={handleLogoutPress}
      />
      <MenuItem
        Lefticon={<Delete width={24} height={24} />}
        title="Delete Account"
        isBorder={true}
        onPress={handleDeleteAccountPress}
        color="#D03238"
      />

      <ConfirmationDialog
        isModalOpen={logoutModal}
        title="Logout"
        message="Are you sure you want to logout?"
        confirmText="Yes, Logout"
        cancelText="Cancel"
        handleSubmit={handleLogout}
        OnCancelPress={() => setLogoutModal(false)}
      />
      <ConfirmationDialog
        isModalOpen={deleteModal}
        title="Delete Account"
        message="Are you sure you want to delete your account?"
        confirmText="Yes, Delete"
        cancelText="Cancel"
        handleSubmit={handledelete}
        OnCancelPress={() => setDeleteModel(false)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  section: {
    justifyContent: 'center',
    height: 56,
    backgroundColor: '#F7F9F9',
  },
  sectionTitle: {
    paddingLeft: 16,
    fontSize: 16,
    fontFamily: 'lato',
    color: '#414241',
  },
});
export default DrawerScreen;
