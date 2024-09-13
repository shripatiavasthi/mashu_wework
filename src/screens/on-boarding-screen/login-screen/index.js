import React, {useState, useContext, useEffect} from 'react';
import {
  View,
  SafeAreaView,
  Text,
  Image,
  ScrollView,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  ImageBackground,
  TouchableOpacity,
} from 'react-native';
import {TextInput, IconButton, HelperText} from 'react-native-paper';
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
import {GLOBAL_IMAGES} from '../../../assets/images/global-images';
import ProfileSvg from '../../../assets/images/imports/icons/profile.svg';
import LockSvg from '../../../assets/images/imports/icons/eyeclose.svg';
import UnLockSvg from '../../../assets/images/imports/icons/eye.svg';

// components
import {Btn} from '../../../components/index';

// navigation
import NavigationService from '../../../navigation/navigation-service';

// redux
import {AuthContext} from '../../../redux/store';

// navigation
import {useFocusEffect, useIsFocused} from '@react-navigation/native';

// utils
import USER_API from '../../../utils/helper/API/USER_API';
import {storeData} from '../../../utils/helper/localStorage';
import {FONT_SIZE_14} from '../../../assets/styles/imports/typography';
import BouncingDotsLoader from '../../../components/bouncing loader/bouncingLoader';
import {useHeader} from '../../../components/header/header-context';

const LoginScreen = () => {

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);

  const {dispatch} = useContext(AuthContext);
  const {loginState} = useContext(AuthContext);
  const [showPass, setShowPass] = useState(true);
  const {setHeaderConfig} = useHeader();

  useFocusEffect(
    React.useCallback(() => {
      setHeaderConfig(prevConfig => ({
        ...prevConfig,
        headerShown: false,
      }));
    }, [setHeaderConfig]),
  );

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
          console.log('API response data:', _data);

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
    <>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="dark-content"
      />
      <KeyboardAvoidingView
        behavior={Platform.OS !== 'android' ? 'height' : 'padding'}
        style={[GLOBAL_STYLE.safeAreaView, GLOBAL_STYLE.bgColor]}>
        <View
          style={{
            flex: 1,
            justifyContent: 'space-between',
          }}>
          <Image
            source={GLOBAL_IMAGES.loginOverlay}
            style={{
              width: '100%',
              resizeMode: 'cover',
              height: '50%',
              borderBottomRightRadius: 24,
              borderBottomLeftRadius: 24,
              backgroundColor: 'white',
            }}
            resizeMode="cover"
          />
          <View style={[GLOBAL_STYLE.safeAreaView, GLOBAL_STYLE.bgColor]}>
            <Formik
              initialValues={{
                email: '',
                password: '',
              }}
              validate={values => {
                const errors = {};
                if (!values.email) {
                  errors.email = 'ⓘ Enter Email Address';
                }
                if (!values.password) {
                  errors.password = 'ⓘ Enter Password';
                }
                return errors;
              }}
              onSubmit={values => {
                console.log('Values:', values);
                const data = {
                  username: values.email,
                  password: values.password,
                };
                submitHandler(data);
              }}>
              {({
                handleChange,
                handleBlur,
                handleSubmit,
                values,
                errors,
                touched,
              }) => (
                <>
                  <View
                    style={[GLOBAL_STYLE.safeAreaView]}
                    contentInsetAdjustmentBehavior="automatic"
                    showsVerticalScrollIndicator={false}>
                    <View style={[GLOBAL_STYLE.container]}>
                      <View style={[STYLE.titleWrap]}>
                        <Text style={[STYLE.title]}>Log In</Text>
                        <Text style={[STYLE.subtitle]}>
                          Welcome, Log in to your account
                        </Text>
                      </View>
                      <View
                        style={{
                          flex: 1,
                          display: 'flex',
                          justifyContent: 'space-between',
                        }}>
                        <View style={[FORM_STYLE.formWrap]}>
                          <React.Fragment>
                            <View style={[FORM_STYLE.formRow]}>
                              <TextInput
                                mode="outlined"
                                selectionColor={COLORS.primaryColor}
                                label="Email Address"
                                keyboardType="default"
                                style={[FORM_STYLE.inputText]}
                                theme={THEMES.inputTheme}
                                outlineColor={COLORS.textBorderColor}
                                placeholder="Email Address"
                                name="email"
                                onChangeText={handleChange('email')}
                                onBlur={handleBlur('email')}
                                value={values.email}
                                error={
                                  errors.email && touched.email && errors.email
                                }
                              />
                              {errors.email && touched.email && errors.email && (
                                <HelperText
                                  type="error"
                                  visible={errors.email}
                                  style={{color: COLORS.redColor}}>
                                  {errors.email}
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
                                            <LockSvg
                                              width={size}
                                              height={size}
                                            />
                                          ) : (
                                            <UnLockSvg
                                              width={size}
                                              height={size}
                                            />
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
                                }}
                                type="error"
                                visible={errorMessage}>
                                {errorMessage}
                              </HelperText>
                            )}
                          </React.Fragment>
                        </View>
                        <View
                          style={{
                            marginBottom: 24,
                          }}>
                          <TouchableOpacity>
                            <Text
                              style={{
                                fontFamily: 'lato',
                                fontWeight: '600',
                                fontSize: 16,
                                color: '#2256DA',
                                paddingHorizontal: 10,
                                marginBottom: 24,
                              }}>
                              Forgot Password?
                            </Text>
                          </TouchableOpacity>

                          <View style={[FORM_STYLE.footerBtnWrap]}>
                            <Btn
                              label={!loading && 'Login'}
                              mode="contained"
                              icon={loading && <BouncingDotsLoader />}
                              color={COLORS.primaryColor}
                              labelColor={COLORS.whiteColor}
                              size="default"
                              uppercase={false}
                              onPress={handleSubmit}
                            />
                          </View>
                        </View>
                      </View>
                    </View>
                  </View>
                </>
              )}
            </Formik>
          </View>
        </View>
      </KeyboardAvoidingView>
    </>
  );
};

export default LoginScreen;
