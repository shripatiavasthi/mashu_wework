// components/SurveyCard.js
import React from 'react';
import {View, StyleSheet, Text, TouchableOpacity} from 'react-native';
import {Card, ProgressBar} from 'react-native-paper';
import ResumeIcon from '../../assets/images/imports/icons/Resume.svg';
import StartIcon from '../../assets/images/imports/icons/Start.svg';

const SurveyCard = ({survey}) => {
  const progress = survey.questionsCompleted / survey.totalQuestions;
  const isExpired = survey.daysLeft <= 3;

  const handleNotificationRedirect = () => {};

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.cardContent}>
          <View
            style={{justifyContent: 'space-between', flexDirection: 'column'}}>
            <View style={styles.header}>
              <Text style={styles.title}>{survey.title}</Text>
            </View>

            <View style={styles.dateContainer}>
              <View style={styles.dateWrapper}>
                <Text style={styles.dateTextLabel}>Start Date</Text>
                <Text style={styles.dateText}>{survey.startDate}</Text>
              </View>
              <View>
                <Text style={styles.dateTextLabel}>End Date</Text>
                <Text style={styles.dateText}>{survey.endDate}</Text>
              </View>
            </View>

            {!survey.notStarted ? (
              <View>
                <ProgressBar
                  progress={progress}
                  color="green"
                  style={styles.progressBar}
                />
                <Text style={styles.progressText}>
                  <Text
                    style={
                      styles.progressTextBold
                    }>{`${survey.questionsCompleted}/${survey.totalQuestions}`}</Text>{' '}
                  Questions Completed
                </Text>
              </View>
            ) : (
              <View style={styles.notStartedContainer}>
                <Text
                  style={
                    styles.notStartedText
                  }>{`${survey.notStarted} Questions`}</Text>
              </View>
            )}
          </View>
        </View>
        <TouchableOpacity style={styles.button}>
          {!survey.notStarted ? (
            <ResumeIcon width={60} height={60} />
          ) : (
            <StartIcon width={60} height={60} />
          )}
        </TouchableOpacity>
      </View>
      {isExpired && (
        <View style={styles.expiryContainer}>
          <Text
            style={
              styles.expiryText
            }>{`Expires in ${survey.daysLeft} days`}</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderColor: '#D3D3D3',
    borderRadius: 10,
    borderWidth: 1,
    marginHorizontal: 16,
    marginBottom: 16,
  },
  card: {
    height: 142,
  },
  cardContent: {
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'space-between',
    padding: 12,
    position: 'relative',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    fontFamily: 'lato',
    color: '#333333',
  },
  dateContainer: {
    flexDirection: 'row',
  },
  dateWrapper: {
    marginRight: 40,
  },
  dateTextLabel: {
    fontSize: 14,
    fontFamily: 'lato',
    color: '#757575',
    marginBottom: 4,
  },
  dateText: {
    fontSize: 14,
    color: '#414241',
    fontFamily: 'lato',
    marginBottom: 4,
    fontWeight: '600',
  },
  progressBar: {
    height: 6,
    width: 244,
    borderRadius: 4,
    marginVertical: 10,
  },
  progressText: {
    fontSize: 14,
    color: '#414241',
  },
  progressTextBold: {
    fontFamily:"lato",
    fontWeight: '600',
  },
  notStartedContainer: {
    backgroundColor: '#E7EFFC',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 8,
    borderRadius: 100,
    alignSelf: 'flex-start',
  },
  notStartedText: {
    fontWeight: '700',
    fontSize: 14,
    color: '#134596',
    fontFamily: 'lato',
    fontStyle: 'italic',
  },
  expiryContainer: {
    height: 24,
    backgroundColor: '#FDD3D3',
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
  },
  expiryText: {
    fontSize: 12,
    color: '#D32F2F',
    textAlign: 'center',
    fontWeight: '500',
  },
  button: {
    position: 'absolute',
    justifyContent: 'center',
    right: 0,
    bottom: 0,
    top: 0,
  },
});

export default SurveyCard;
