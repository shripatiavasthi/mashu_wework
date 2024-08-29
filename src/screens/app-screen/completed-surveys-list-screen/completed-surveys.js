// screens/CompletedSurveys.js
import React from 'react';
import {StyleSheet, ScrollView} from 'react-native';
import CompletedSurveyCard from './complete-surveyCard';
import {useHeader} from '../../../components/header/header-context';
import {useFocusEffect} from '@react-navigation/native';

const CompletedSurveys = () => {
  const surveyData = [
    {
      title: 'Survey Test 1',
      submittedOn: 'Jun 27, 2024 08:15 AM',
      questionsAttempted: '22/25 Questions attempted',
    },
    {
      title: 'Survey Test 2',
      submittedOn: 'Jun 19, 2024 02:14 PM',
      questionsAttempted: '35/40 Questions attempted',
    },
    {
      title: 'Survey Test 3',
      submittedOn: 'Jun 12, 2024 12:14 PM',
      questionsAttempted: '35/35 Questions attempted',
    },
    {
      title: 'Survey Test 4',
      submittedOn: 'Jun 09, 2024 11:56 PM',
      questionsAttempted: '40/40 Questions attempted',
    },
    {
      title: 'Survey Test 5',
      submittedOn: 'Jun 08, 2024 06:27 AM',
      questionsAttempted: '32/50 Questions attempted',
    },
  ];

  const {setHeaderConfig} = useHeader();

  useFocusEffect(
    React.useCallback(() => {
      setHeaderConfig(prevConfig => ({
        ...prevConfig,
        showBack: true,
        showMenu: false,
        headerTitle: 'Completed Surveys',
      }));
    }, [setHeaderConfig]),
  );

  return (
    <ScrollView style={styles.container}>
      {surveyData.map((survey, index) => (
        <CompletedSurveyCard
          key={index}
          title={survey.title}
          submittedOn={survey.submittedOn}
          questionsAttempted={survey.questionsAttempted}
        />
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
});

export default CompletedSurveys;
