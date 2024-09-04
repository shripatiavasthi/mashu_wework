import React, {Component, useState, useContext, useEffect} from 'react';
import {
  View,
  SafeAreaView,
  Text,
  Image,
  ScrollView,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {Svg, Image as ImageSvg, SvgUri} from 'react-native-svg';
import {TextInput, Button, IconButton, HelperText} from 'react-native-paper';
import {Formik} from 'formik';

// splash screen
// import SplashScreen from 'react-native-splash-screen';

// styles
import {COLORS} from '../../../assets/styles/imports/variables';
import {GLOBAL_STYLE} from '../../../assets/styles/global-style';
import {FORM_STYLE} from '../../../assets/styles/imports/form-style';
import THEMES from '../../../assets/styles/themes';
import {STYLE} from './style';

// images
import {
  GLOBAL_IMAGES,
  GLOBAL_ILLUSTRATION,
} from '../../../assets/images/global-images';
import SurveySvg from '../../../assets/images/imports/illustration/survey.svg';
import ProfileSvg from '../../../assets/images/imports/icons/profile.svg';
import LockSvg from '../../../assets/images/imports/icons/lock.svg';
import UnLockSvg from '../../../assets/images/imports/icons/unlock.svg';

// components
import {Btn, RadioList, Loader} from '../../../components/index';

// navigation
import NavigationService from '../../../navigation/navigation-service';

// redux
import {AuthContext} from '../../../redux/store';

// navigation
import {useIsFocused} from '@react-navigation/native';

// utils
import USER_API from '../../../utils/helper/API/USER_API';
import {storeData} from '../../../utils/helper/localStorage';
import {FONT_SIZE_14} from '../../../assets/styles/imports/typography';

const LoginScreen = () => {
  const isFocused = useIsFocused();

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);

  const {dispatch} = useContext(AuthContext);
  const {loginState} = useContext(AuthContext);
  const [showPass, setShowPass] = useState(true);

  useEffect(() => {}, []);

  const submitHandler = data => {
    setErrorMessage(null);
    setLoading(true);
    console.log(loginState.refreshFCMToken, 'loginState.refreshFCMToken');

    // ! Manually adding fcm_token to the user data
    data['fcm_token'] = loginState.fcmToken;

    // * Calling api on press and returning appropriate data accordingly.
    // loginAPI(userData)
    const authorize = async () => {
      let username = '';
      let authToken = '';
      let firstname = '';
      let lastname = '';
      let dataStatus = null;
      try {
        const response = await USER_API.LOGIN(data);
        if (response) {
          let _data = response.data;
          console.log('API response datac:', _data.first_name);

          if (_data.status === 'success') {
            console.log('Account has been found!');

            // store authToken in local-storage
            storeData('@authToken', _data.access_token)
              .then(res => console.log('Auth-token stored in local-storage'))
              .catch(err => console.log(err));

            // store username in local-storage
            storeData('@username', _data.username)
              .then(res => console.log('Username stored in local-storage'))
              .catch(err => console.log(err));

            storeData('@firstname', _data.first_name)
              .then(res => console.log('first name stored in local-storage'))
              .catch(err => console.log(err));

            storeData('@lastname', _data.last_name)
              .then(res => console.log('last name stored in local-storage'))
              .catch(err => console.log(err));

            username = _data.username;
            authToken = _data.access_token;
            firstname = _data.first_name;
            lastname = _data.last_name;
            const res = await USER_API.GET_DATA_USE_STATUS(_data.access_token);
            console.log('USER_API.GET_DATA_USE_STATUS');
            if (res) {
              let dataUseResponse = res.data;

              console.log('checkForDataUseStatus:', dataUseResponse);
              if (dataUseResponse.status === 'success') {
                dataStatus = dataUseResponse?.data_status;
                // dispatch({
                //   type: 'DATA_USE_STATUS',
                //   dataUseStatus: dataUseResponse?.data_status,
                // });
                storeData('@dataUseStatus', dataUseResponse?.data_status);
              } else {
                dispatch({
                  type: 'DATA_USE_STATUS',
                  dataUseStatus: false,
                });
                storeData('@dataUseStatus', false);
              }
            }
            dispatch({
              type: 'LOGIN',
              username: username,
              authToken: authToken,
              firstname: firstname,
              lastname: lastname,
            });
            dispatch({
              type: 'DATA_USE_STATUS',
              dataUseStatus: dataStatus,
            });
            setLoading(false);
          } else {
            setErrorMessage(_data.message);
            setLoading(false);
          }
        }
      } catch (err) {
        console.log(err);
      }
    };

    authorize();
  };

  return (
    <SafeAreaView style={[GLOBAL_STYLE.safeAreaView, GLOBAL_STYLE.bgColor]}>
      {isFocused && (
        <View
          style={{
            backgroundColor: COLORS.lightGreyColor,
            height: StatusBar.currentHeight,
          }}>
          <SafeAreaView>
            <StatusBar
              translucent
              backgroundColor={COLORS.lightGreyColor}
              barStyle={'dark-content'}
            />
          </SafeAreaView>
        </View>
      )}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'android' ? 'height' : 'padding'}
        style={[GLOBAL_STYLE.safeAreaView]}>
        <Formik
          initialValues={{
            username: '',
            password: '',
          }}
          validate={values => {
            const errors = {};
            if (!values.username) {
              errors.username = 'Required';
            }
            if (!values.password) {
              errors.password = 'Required';
            }
            // if (
            //   !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(
            //     values.username,
            //   ) &&
            //   !/^[6789]\d{9}$/i.test(values.username)
            // ) {
            //   errors.username = 'Enter username';
            // }
            return errors;
          }}
          onSubmit={values => {
            console.log('Values:', values);
            submitHandler(values);
          }}>
          {({
            handleChange,
            handleBlur,
            handleSubmit,
            values,
            errors,
            touched,
          }) => (
            <React.Fragment>
              <ScrollView
                style={[GLOBAL_STYLE.safeAreaView]}
                contentInsetAdjustmentBehavior="automatic"
                showsVerticalScrollIndicator={false}>
                <View style={[GLOBAL_STYLE.container]}>
                  <View style={[STYLE.logoWrap]}>
                    <Image source={GLOBAL_IMAGES.logo} style={[STYLE.logo]} />
                  </View>
                  <View style={[STYLE.imageWrap]}>
                    {/* <SurveySvg width="100%" height="195" /> */}
                    <Image
                      source={GLOBAL_IMAGES.loginImage}
                      style={[STYLE.image]}
                    />
                  </View>
                  <View style={[STYLE.titleWrap]}>
                    <Text style={[STYLE.title]}>Login</Text>
                  </View>
                  <View style={[FORM_STYLE.formWrap]}>
                    <React.Fragment>
                      <View style={[FORM_STYLE.formRow]}>
                        <TextInput
                          mode="outlined"
                          selectionColor={COLORS.primaryColor}
                          label="Username"
                          keyboardType="default"
                          style={[FORM_STYLE.inputText]}
                          theme={THEMES.inputTheme}
                          outlineColor={COLORS.textBorderColor}
                          placeholder="Username"
                          name="username"
                          onChangeText={handleChange('username')}
                          onBlur={handleBlur('username')}
                          value={values.username}
                          error={
                            errors.username &&
                            touched.username &&
                            errors.username
                          }
                          // value={values.facebook}
                          // onChangeText={handleChange("facebook")}
                          // onBlur={handleBlur("facebook")}
                          right={
                            <TextInput.Icon
                              style={{marginRight: 30, paddingLeft: 0}}
                              rippleColor="rgba(0,0,0,0)"
                              onPress={() => {
                                console.log('test');
                              }}
                              name={() => <ProfileSvg />}
                            />
                          }
                        />
                        {errors.username &&
                          touched.username &&
                          errors.username && (
                            <HelperText
                              type="error"
                              visible={errors.username}
                              style={{color: COLORS.redColor}}>
                              {errors.username}
                            </HelperText>
                          )}
                      </View>
                      <View style={[FORM_STYLE.formRow]}>
                        <TextInput
                          mode="outlined"
                          secureTextEntry={showPass}
                          selectionColor={COLORS.primaryColor}
                          label="Password"
                          style={[FORM_STYLE.inputText]}
                          theme={THEMES.inputTheme}
                          outlineColor={COLORS.textBorderColor}
                          placeholder="Password"
                          name="password"
                          onChangeText={handleChange('password')}
                          onBlur={handleBlur('password')}
                          value={values.password}
                          error={
                            errors.password &&
                            touched.password &&
                            errors.password
                          }
                          // value={values.facebook}
                          // onChangeText={handleChange("facebook")}
                          // onBlur={handleBlur("facebook")}
                          right={
                            <TextInput.Icon
                              name={() => (
                                <IconButton
                                  icon={({color, size}) =>
                                    showPass ? (
                                      <LockSvg width={size} height={size} />
                                    ) : (
                                      <UnLockSvg width={size} height={size} />
                                    )
                                  }
                                  size={24}
                                  onPress={() => {
                                    setShowPass(!showPass);
                                  }}
                                />
                              )}
                              style={{marginRight: 30, paddingLeft: 0}}
                            />
                          }
                        />
                        {errors.password &&
                          touched.password &&
                          errors.password && (
                            <HelperText
                              type="error"
                              visible={errors.password}
                              style={{color: COLORS.redColor}}>
                              {errors.password}
                            </HelperText>
                          )}
                      </View>
                      {errorMessage != null && (
                        <HelperText
                          style={{
                            textAlign: 'center',
                            fontSize: FONT_SIZE_14,
                            color: COLORS.redColor,
                            marginBottom: 40,
                          }}
                          type="error"
                          visible={errorMessage}>
                          {errorMessage}
                        </HelperText>
                      )}
                    </React.Fragment>
                  </View>
                </View>
              </ScrollView>
              <View style={[FORM_STYLE.footerBtnWrap]}>
                <Btn
                  disabled={loading}
                  loading={loading}
                  label="Login"
                  mode="contained"
                  color={COLORS.primaryColor}
                  labelColor={COLORS.whiteColor}
                  size="default"
                  // style={}
                  onPress={handleSubmit}
                />
              </View>
            </React.Fragment>
          )}
        </Formik>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default LoginScreen;
