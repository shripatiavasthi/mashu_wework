import {View, Text, Touchable} from 'react-native';
import React, {useState} from 'react';
import {useHeader} from '../../../components/header/header-context';
import {useFocusEffect} from '@react-navigation/native';
import BouncingDotsLoader from '../../../components/bouncing loader/bouncingLoader';
import {COLORS} from '../../../assets/styles/imports/variables';
import {GLOBAL_STYLE} from '../../../assets/styles/global-style';
import {STYLE} from '../login-screen/style';
import {Btn} from '../../../components';
import {TouchableOpacity} from 'react-native-gesture-handler';
import navigationService from '../../../navigation/navigation-service';
import USER_API from '../../../utils/helper/API/USER_API';

const EmailSent = ({route, navigation}) => {
  const {setHeaderConfig} = useHeader();
  const [loading, setLoading] = useState(false);
  const {email} = route.params;

  useFocusEffect(
    React.useCallback(() => {
      setHeaderConfig(prevConfig => ({
        ...prevConfig,
      }));
    }, [setHeaderConfig]),
  );

  const submitHandler = async data => {
    setLoading(true);
    try {
      const response = await USER_API.VALIDATE_EMAIL(email);
      console.log('calling forgot api...', response.data);
    } catch (error) {
      console.error('Error validating email:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={[GLOBAL_STYLE.safeAreaView, GLOBAL_STYLE.bgColor]}>
      <View style={[GLOBAL_STYLE.container, {flex: 1, marginBottom: '20%'}]}>
        <View style={{flex: 1, justifyContent: 'center'}}>
          <View style={[STYLE.titleWrap]}>
            <Text style={[STYLE.title]}>Check your email</Text>
            <Text style={[STYLE.subtitle]}>
              An email has been sent to{' '}
              <Text
                style={{
                  fontFamily: 'lato',
                  fontSize: 16,
                  fontWeight: '700',
                }}>
                {email}
              </Text>{' '}
              please check your email to reset your password.
            </Text>
            <View style={{flexDirection: 'row'}}>
              <Text style={[STYLE.subtitle, {color: '#666666'}]}>
                Did not get it?
              </Text>
              <TouchableOpacity onPress={submitHandler}>
                <Text
                  style={[
                    STYLE.subtitle,
                    {marginLeft: 5, color: '#2256DA', fontWeight: '600'},
                  ]}>
                  Send it again
                </Text>
              </TouchableOpacity>
            </View>
          </View>
          <View style={{marginTop: 34}}>
            <Btn
              roundness={8}
              label={!loading ? 'Back to Login' : null}
              mode="contained"
              icon={loading ? <BouncingDotsLoader /> : null}
              color={COLORS.primaryColor}
              labelColor={COLORS.whiteColor}
              size="default"
              uppercase={false}
              onPress={() => navigationService.navigate('login-screen')}
            />
          </View>
        </View>
      </View>
    </View>
  );
};

export default EmailSent;
