import React, {Component, useState, useContext, useEffect} from 'react';
import {
  View,
  SafeAreaView,
  Text,
  Image,
  ScrollView,
  StatusBar,
} from 'react-native';
import {Svg, Image as ImageSvg, SvgUri} from 'react-native-svg';
import { TextInput, Button, IconButton } from 'react-native-paper';


// splash screen
// import SplashScreen from 'react-native-splash-screen';

// styles
import {COLORS} from '../../../assets/styles/imports/variables';
import {GLOBAL_STYLE} from '../../../assets/styles/global-style';
import {FORM_STYLE} from '../../../assets/styles/imports/form-style';
import THEMES from '../../../assets/styles/themes';

// images
import {GLOBAL_IMAGES, GLOBAL_ILLUSTRATION} from '../../../assets/images/global-images';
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
import { STYLE } from './style';

const LoginScreen = () => {
  const isFocused = useIsFocused();
  
  const [loading, setLoading] = useState(true);

  const {dispatch} = useContext(AuthContext);
  const {loginState} = useContext(AuthContext);
  const [showPass, setShowPass] = useState(true);

  useEffect(() => {
   
  }, []);

  const submitHandler = () => {
    dispatch({
      type: "LOGIN",
      username: "test"
    })
  }

  return (
    <SafeAreaView
      style={[GLOBAL_STYLE.safeAreaView, GLOBAL_STYLE.bgColor]}>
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
      <ScrollView
        style={[GLOBAL_STYLE.safeAreaView]}
        contentInsetAdjustmentBehavior="automatic"
        showsVerticalScrollIndicator={false}>
        <View style={[GLOBAL_STYLE.container]}>
          <View style={[STYLE.logoWrap]}>
            <Image
              source={GLOBAL_IMAGES.logo}
              style={[STYLE.logo]}
            />
          </View>
          <View style={[STYLE.logoWrap]}>
            <SurveySvg width="100%" height="195"/>
          </View>
          <View style={[STYLE.titleWrap]}>
            <Text style={[STYLE.title]}>
              Login
            </Text>
          </View>
          <View style={[FORM_STYLE.formWrap]}>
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
                // value={values.facebook}
                // onChangeText={handleChange("facebook")}
                // onBlur={handleBlur("facebook")}
                right={
                  <TextInput.Icon
                    style={{ marginRight: 30, paddingLeft: 0 }}
                    rippleColor="rgba(0,0,0,0)"
                    onPress={() => {console.log("test")}}
                    name={() => (
                      <ProfileSvg/>
                    )}
                  />
                }
              />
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
                // value={values.facebook}
                // onChangeText={handleChange("facebook")}
                // onBlur={handleBlur("facebook")}
                right={
                  <TextInput.Icon
                    name={() => (
                        <IconButton
                          icon={({ color, size }) => (
                            showPass ? <LockSvg width={size} height={size} /> : <UnLockSvg width={size} height={size} />
                          )}
                          size={24}
                          onPress={() => { setShowPass(!showPass) }}
                        />
                    )}
                    style={{ marginRight: 30, paddingLeft: 0 }}
                  />
                }
              />
            </View>
            <View style={[FORM_STYLE.formRow, FORM_STYLE.btnWrap]}>
              <Btn
                label="Login"
                mode="contained"
                color={COLORS.primaryColor}
                labelColor={COLORS.primaryDarkColor}
                size="default"
                // style={}
                onPress={() => {
                  submitHandler()
                }}
              />
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default LoginScreen;
