// screens/CompletedSurveys.js
import React, {useContext, useEffect, useMemo, useState} from 'react';
import {StyleSheet, ScrollView} from 'react-native';
import CompletedSurveyCard from './complete-surveyCard';
import {useHeader} from '../../../components/header/header-context';
import {useFocusEffect} from '@react-navigation/native';
import SURVEY_API from '../../../utils/helper/API/SURVEY_API';
import {AuthContext} from '../../../redux/store';
import moment, {isMoment} from 'moment-timezone';
import {Loader} from '../../../components';

const CompletedSurveys = () => {
  const {loginState} = useContext(AuthContext);
  const [surveyList, setSurveyList] = useState([]);
  const [loading, setLoading] = useState(false);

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
        setSurveyList(response.data.list);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching completed survey:', error);
        setLoading(false);
      });
  }, []);

  if (loading) return <Loader />;

  return (
    <ScrollView style={styles.container}>
      {surveyList.map(
        (survey, index) =>
          survey.answer > 0 &&
          moment.tz(survey.start_date, 'US/Mountain').isBefore(currentTime) && (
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
          ),
      )}
    </ScrollView>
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
