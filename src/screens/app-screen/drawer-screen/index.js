import {StyleSheet, Text, View} from 'react-native';
import React, {useEffect} from 'react';
import ProfileHeader from './profile-header';
import MenuItem from './menu-item';
import EyeLensIcon from '../../../assets/images/imports/icons/eyelens.svg';
import Delete from '../../../assets/images/imports/icons/delete.svg';
import Power from '../../../assets/images/imports/icons/power.svg';
import CircleTick from '../../../assets/images/imports/icons/circletick.svg';
import navigationService from '../../../navigation/navigation-service';
import {useHeader} from '../../../components/header/header-context';
import {useFocusEffect} from '@react-navigation/native';

const DrawerScreen = () => {
  const {setHeaderConfig} = useHeader();

  useFocusEffect(
    React.useCallback(() => {
      setHeaderConfig(prevConfig => ({
        ...prevConfig,
        showLogo: false,
        showBack: false,
        isDrawerOpen: true,
        showNotifyAction: false,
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
    // Handle logout
  };

  const handleDeleteAccountPress = () => {
    // Handle account deletion
  };

  return (
    <View style={styles.container}>
      <ProfileHeader
        name="Anabella Angela"
        email="jennifer.taylor5894@example.com"
      />

      <MenuItem
        Lefticon={<EyeLensIcon width={24} height={24} />}
        title="Data Use"
        onPress={handleDataUsePress}
      />
      <MenuItem
        Lefticon={<CircleTick width={24} height={24} />}
        title="Completed Surveys"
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
        onPress={handleDeleteAccountPress}
        color="#D03238"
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
    color: '##414241',
  },
});
export default DrawerScreen;
