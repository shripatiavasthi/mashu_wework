// screens/CompletedSurveys.js
import React, {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  StyleSheet,
  ScrollView,
  SafeAreaView,
  View,
  RefreshControl,
} from 'react-native';
import CompletedSurveyCard from './complete-surveyCard';
import {useHeader} from '../../../components/header/header-context';
import {useFocusEffect} from '@react-navigation/native';
import SURVEY_API from '../../../utils/helper/API/SURVEY_API';
import {AuthContext} from '../../../redux/store';
import moment, {isMoment} from 'moment-timezone';
import {Loader} from '../../../components';
import {GLOBAL_STYLE} from '../../../assets/styles/global-style';
import {Text} from 'react-native';
import EmptySurveyIcon from '../../../assets/images/imports/icons/Emptysurvey.svg';

const CompletedSurveys = () => {
  const {loginState} = useContext(AuthContext);
  const [surveyList, setSurveyList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const {setHeaderConfig} = useHeader();
  const currentTime = useMemo(() => moment.tz('US/Mountain'), []);

  useFocusEffect(
    React.useCallback(() => {
      setHeaderConfig(prevConfig => ({
        ...prevConfig,
        showBack: true,
        showMenu: false,
        showLogo: false,
        headerTitle: 'Completed Surveys',
      }));
    }, [setHeaderConfig]),
  );

  useEffect(() => {
    setLoading(true);
    SURVEY_API.COMPLETED_SURVEY(loginState.authToken)
      .then(response => {
        console.log('Completed Survey Data:', response.data);
        const filteredSurveys = response.data.list.filter(
          survey =>
            survey.answer > 0 &&
            moment.tz(survey.start_date, 'US/Mountain').isBefore(currentTime),
        );
        setSurveyList(filteredSurveys);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching completed survey:', error);
        setLoading(false);
      });
  }, []);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      const response = await SURVEY_API.COMPLETED_SURVEY(loginState.authToken);
      console.log('Refreshed Survey Data:', response.data);
      const filteredSurveys = response.data.list.filter(
        survey =>
          survey.answer > 0 &&
          moment.tz(survey.start_date, 'US/Mountain').isBefore(currentTime),
      );
      setSurveyList(filteredSurveys);
    } catch (error) {
      console.error('Error refreshing completed survey:', error);
    } finally {
      setRefreshing(false);
    }
  }, [loginState.authToken]);

  return (
    <SafeAreaView style={[GLOBAL_STYLE.safeAreaView, GLOBAL_STYLE.bgColor]}>
      {loading ? (
        <Loader />
      ) : surveyList.length === 0 ? (
        <>
          <ScrollView
            contentContainerStyle={{flex: 1}}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }>
            <View
              style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
                paddingHorizontal: 16,
              }}>
              <View
                style={{
                  width: '65%',
                  alignItems: 'center',
                  marginBottom: 150,
                }}>
                <EmptySurveyIcon />
                <View
                  style={{
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginTop: 16,
                  }}>
                  <Text
                    style={{
                      fontFamily: 'lato',
                      fontSize: 16,
                      color: 'black',
                      textAlign: 'center',
                      lineHeight: 24,
                    }}>
                    It looks like you haven't completed any surveys yet.
                  </Text>
                </View>
              </View>
            </View>
          </ScrollView>
        </>
      ) : (
        <>
          <ScrollView
            style={styles.container}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }>
            {surveyList.map((survey, index) => (
              <CompletedSurveyCard
                key={index}
                title={survey.survey_name}
                submittedOn={moment
                  .tz(survey.modified_at, 'US/Mountain')
                  .format('MMM DD, YYYY')}
                questionsAttempted={`${survey.answer}/${survey.questions} ${
                  survey.questions > 1 ? 'Questions' : 'Question'
                } attempted`}
              />
            ))}
          </ScrollView>
        </>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginBottom: 10,
  },
});

export default CompletedSurveys;
