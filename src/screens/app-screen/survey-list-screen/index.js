import React, {Component, useState, useContext, useEffect} from 'react';
import {
  View,
  SafeAreaView,
  Text,
  Image,
  ScrollView,
  StatusBar,
  useWindowDimensions,
} from 'react-native';
import {Svg, Image as ImageSvg, SvgUri} from 'react-native-svg';
import {TextInput, Button, IconButton} from 'react-native-paper';
import RenderHTML from 'react-native-render-html';

// splash screen
// import SplashScreen from 'react-native-splash-screen';

// styles
import {COLORS} from '../../../assets/styles/imports/variables';
import {GLOBAL_STYLE} from '../../../assets/styles/global-style';
import {FORM_STYLE} from '../../../assets/styles/imports/form-style';
import THEMES from '../../../assets/styles/themes';

// images

import SurveySvg from '../../../assets/images/imports/illustration/survey.svg';
import {
  GLOBAL_IMAGES,
  GLOBAL_ILLUSTRATION,
} from '../../../assets/images/global-images';
import ArrowRightSvg from '../../../assets/images/imports/icons/arrow-right.svg';
import SurveyListSvg from '../../../assets/images/imports/illustration/survey-list.svg';

// components
import {
  Btn,
  RadioList,
  Loader,
  MainHeader,
  InfoCard,
} from '../../../components/index';

// navigation
import NavigationService from '../../../navigation/navigation-service';

// redux
import {AuthContext} from '../../../redux/store';

// navigation
import {useIsFocused} from '@react-navigation/native';
import {STYLE} from './style';

// utils
import SURVEY_API from '../../../utils/helper/API/SURVEY_API';
import {storeData} from '../../../utils/helper/localStorage';

const SurveyListScreen = () => {
  const {dispatch} = useContext(AuthContext);
  const {loginState} = useContext(AuthContext);

  const [surveyList, setSurveyList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchSurvey = async token => {
      try {
        const res = await SURVEY_API.SURVEY(token);
        let _data = res.data;
        if (_data != null) {
          setSurveyList(_data?.list);
          setIsLoading(false);
        }
      } catch (error) {
        console.log(error);
      }
    };
    fetchSurvey(loginState.authToken);
  }, []);

  return (
    <SafeAreaView style={[GLOBAL_STYLE.safeAreaView, GLOBAL_STYLE.bgColor]}>
      {/* <MainHeader
        statusBg={COLORS.whiteColor}
        barStyle={'dark-content'}
        homeAction={true}
      /> */}
      {isLoading ? (
        <Loader />
      ) : (
        <ScrollView
          style={[GLOBAL_STYLE.safeAreaView]}
          contentInsetAdjustmentBehavior="automatic"
          showsVerticalScrollIndicator={false}>
          <View style={[GLOBAL_STYLE.container]}>
            {surveyList &&
              surveyList.map((item, index) => {
                return (
                  <View key={index} style={[STYLE.cardBlankWrap]}>
                    <InfoCard
                      // image={<SurveySvg />}
                      image={
                        <Image
                          source={GLOBAL_IMAGES.surveyImage}
                          style={{
                            width: '100%',
                            height: 200,
                            resizeMode: 'cover',
                            borderTopRightRadius: 16,
                            borderTopLeftRadius: 16,
                          }}
                        />
                      }
                      title={item.survey_name}
                      btn={
                        <View style={[STYLE.btnWrap]}>
                          <Btn
                            label=""
                            mode="contained"
                            color={COLORS.primaryColor}
                            labelColor={COLORS.primaryDarkColor}
                            size="default"
                            icon={<ArrowRightSvg style={{marginLeft: 20}} />}
                            onPress={() => {
                              storeData('@currentSurveyId', item._id);
                              dispatch({
                                type: 'CURRENT_SURVEY_ID',
                                currentSurveyId: item._id,
                              });
                              NavigationService.navigate('survey-quiz-screen', {
                                id: item._id,
                              });
                            }}
                            // onPress={() => {}}
                          />
                        </View>
                      }
                    />
                  </View>
                );
              })}
          </View>
          <View style={{height: 100}}></View>
        </ScrollView>
      )}
    </SafeAreaView>
  );
};

export default SurveyListScreen;
