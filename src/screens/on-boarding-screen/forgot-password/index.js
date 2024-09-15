import React, {useState} from 'react';
import {Text, View} from 'react-native';
import {TextInput, HelperText} from 'react-native-paper';
import {useHeader} from '../../../components/header/header-context';
import {useFocusEffect} from '@react-navigation/native';
import {Formik} from 'formik';
import {Btn} from '../../../components';
import BouncingDotsLoader from '../../../components/bouncing loader/bouncingLoader';
import {COLORS} from '../../../assets/styles/imports/variables';
import {GLOBAL_STYLE} from '../../../assets/styles/global-style';
import {STYLE} from '../login-screen/style';
import {FORM_STYLE} from '../../../assets/styles/imports/form-style';
import themes from '../../../assets/styles/themes';
import USER_API from '../../../utils/helper/API/USER_API';
import {FONT_SIZE_14} from '../../../assets/styles/imports/typography';
import navigationService from '../../../navigation/navigation-service';

const ForgotPassword = ({route, navigation}) => {
  const {setHeaderConfig} = useHeader();
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [isEmail, setIsEmail] = useState(route.params.email || '');

  useFocusEffect(
    React.useCallback(() => {
      setHeaderConfig(prevConfig => ({
        ...prevConfig,
        headerShown: true,
        showLogo: false,
        showBack: true,
        headerBottomBorderColor: 'transparent',
      }));
    }, [setHeaderConfig]),
  );

  const submitHandler = async data => {
    setLoading(true);
    setErrorMessage(null);
    try {
      const response = await USER_API.VALIDATE_EMAIL(data.email);

      if (response.status === 200) {
        console.log('calling forgot api...', response.data);
        navigationService.navigate('email-sent-screen', {email: isEmail});
        // navigation.navigate('ResetPassword', {email: data.email});
      } else {
        setErrorMessage('Email not found. Please enter a valid email.');
      }
    } catch (error) {
      console.error('Error validating email:', error);
      setErrorMessage('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };
  return (
    <View style={[GLOBAL_STYLE.safeAreaView, GLOBAL_STYLE.bgColor]}>
      <Formik
        initialValues={{
          email: isEmail,
        }}
        validate={values => {
          const errors = {};
          if (!values.email) {
            errors.email = 'ⓘ Enter Email Address';
          }
          return errors;
        }}
        onSubmit={values => {
          const data = {
            email: values.email,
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
          <View style={[GLOBAL_STYLE.safeAreaView]}>
            <View style={[GLOBAL_STYLE.container, {flex: 1}]}>
              <View style={{flex: 1, justifyContent: 'center'}}>
                <View style={[STYLE.titleWrap]}>
                  <Text style={[STYLE.title]}>Forgot Password?</Text>
                  <Text style={[STYLE.subtitle]}>
                    Enter the email associated with your account and we'll send
                    you a link to reset your password.
                  </Text>
                </View>

                {/* Form Fields */}
                <View style={{justifyContent: 'space-between'}}>
                  <View style={[FORM_STYLE.formRow]}>
                    <TextInput
                      mode="outlined"
                      selectionColor={COLORS.primaryColor}
                      label="Email Address"
                      keyboardType="default"
                      style={[FORM_STYLE.inputText]}
                      theme={themes.inputTheme}
                      outlineColor={COLORS.textBorderColor}
                      placeholder="Email Address"
                      autoFocus
                      name="email"
                      onChangeText={text => {
                        handleChange('email')(text);
                        setIsEmail(text);
                      }}
                      onBlur={handleBlur('email')}
                      value={isEmail}
                      error={errors.email && touched.email && errors.email}
                    />
                    {errors.email && touched.email && errors.email && (
                      <HelperText
                        type="error"
                        visible={errors.email}
                        style={{color: COLORS.erroRedColor}}>
                        {errors.email}
                      </HelperText>
                    )}
                  </View>

                  {/* Error Message */}
                  {errorMessage && (
                    <HelperText
                      style={{
                        textAlign: 'center',
                        fontSize: FONT_SIZE_14,
                        color: COLORS.erroRedColor,
                      }}
                      type="error"
                      visible={!!errorMessage}>
                      {errorMessage}
                    </HelperText>
                  )}
                </View>
              </View>

              {/* Login Button */}
              <View style={{marginBottom: 24}}>
                <Btn
                  label={!loading ? 'Submit' : null}
                  mode="contained"
                  icon={loading ? <BouncingDotsLoader /> : null}
                  color={COLORS.primaryColor}
                  labelColor={COLORS.whiteColor}
                  size="default"
                  uppercase={false}
                  onPress={handleSubmit}
                />
              </View>
            </View>
          </View>
        )}
      </Formik>
    </View>
  );
};

export default ForgotPassword;
