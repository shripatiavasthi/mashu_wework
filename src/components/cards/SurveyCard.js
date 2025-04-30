import React, {useMemo} from 'react';
import {View, StyleSheet, Text, TouchableOpacity} from 'react-native';
import {ProgressBar} from 'react-native-paper';
import ResumeIcon from '../../assets/images/imports/icons/Resume.svg';
import StartIcon from '../../assets/images/imports/icons/Start.svg';
import moment from 'moment-timezone';

const SurveyCard = ({survey, onStart, onResume}) => {
  const {
    survey_name,
    start_date,
    end_date,
    answer,
    questions,
    is_active,
    status,
    is_completed,
  } = survey;
  console.log('survey_name', survey);
  const progress = useMemo(() => answer / questions, [answer, questions]);
  const startDateFormatted = useMemo(
    () => moment(start_date).format('MMM DD, YYYY'),
    [start_date],
  );
  const endDateFormatted = useMemo(
    () => moment(end_date).format('MMM DD, YYYY'),
    [end_date],
  );
  const currentTime = useMemo(() => moment(), []);
  const endDateMoment = useMemo(() => moment(end_date), [end_date]);
  const daysLeft = useMemo(
    () => endDateMoment.diff(currentTime, 'days'),
    [endDateMoment, currentTime],
  );
  const isExpired = useMemo(() => daysLeft <= 2, [daysLeft]);

  const getExpiryMessage = () => {
    const today = moment().format('MMM DD, YYYY');
    const tomorrow = moment().add(1, 'days').format('MMM DD, YYYY');
    const twoDaysLater = moment().add(2, 'days').format('MMM DD, YYYY');
  
    if (endDateFormatted === today) {
      return 'Expires Today';
    } else if (endDateFormatted === tomorrow) {
      return 'Expires Tomorrow';
    } else if (endDateFormatted === twoDaysLater) {
      return 'Expires in 2 days';
    } else if (moment(endDateFormatted, 'MMM DD, YYYY').isBefore(moment(today, 'MMM DD, YYYY'))) {
      return 'Expired';
    }
    return `Expires in ${daysLeft} days`;
  };

  const handlePress = () => {
    if (answer > 0) {
      onResume();
    } else {
      onStart();
    }
  };

  if (
    (status === 'pending' || status === 'in-progress') &&
    moment(start_date).isBefore(currentTime) &&
    is_active &&
    !is_completed
  ) {
    return (
      <View style={styles.container}>
        <View style={styles.card}>
          <View style={styles.cardContent}>
            <View
              style={{
                justifyContent: 'space-between',
                flexDirection: 'column',
                width: '100%',
              }}>
              <View style={styles.header}>
                <Text style={styles.title}>{survey.survey_name}</Text>
              </View>

              <View
                style={{
                  flexDirection: 'row',
                  width: '100%',
                }}>
                <View>
                  <View style={styles.dateContainer}>
                    <View style={styles.dateWrapper}>
                      <Text style={styles.dateTextLabel}>Start Date</Text>
                      <Text style={styles.dateText}>{startDateFormatted}</Text>
                    </View>
                    <View>
                      <Text style={styles.dateTextLabel}>End Date</Text>
                      <Text style={styles.dateText}>{endDateFormatted}</Text>
                    </View>
                  </View>

                  {survey.answer > 0 ? (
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
                          }>{`${survey.answer}/${survey.questions} `}</Text>
                        {`${
                          survey.questions > 1 ? 'Questions' : 'Question'
                        } Completed`}
                      </Text>
                    </View>
                  ) : (
                    <View style={styles.notStartedContainer}>
                      <Text style={styles.notStartedText}>{`${
                        survey.questions
                      } ${
                        survey.questions > 1 ? 'Questions' : 'Question'
                      }`}</Text>
                    </View>
                  )}
                </View>

                {survey.questions > 0 && (
                  <TouchableOpacity style={styles.button} onPress={handlePress}>
                    {survey.answer > 0 ? (
                      <ResumeIcon width={60} height={60} />
                    ) : (
                      <StartIcon width={60} height={60} />
                    )}
                  </TouchableOpacity>
                )}
              </View>
            </View>
          </View>
        </View>
        {isExpired && (
          <View style={styles.expiryContainer}>
            <Text style={styles.expiryText}>
              {getExpiryMessage()}
            </Text>
          </View>
        )}
      </View>
    );
  }
  return null;
};

const styles = StyleSheet.create({
  container: {
    borderColor: '#D3D3D3',
    borderRadius: 10,
    borderWidth: 1,
    marginHorizontal: 16,
    marginBottom: 16,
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
    fontFamily: 'lato',
    fontWeight: '700',
  },
  notStartedContainer: {
    marginTop: 5,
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
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
  },
  expiryText: {
    fontSize: 12,
    color: '#D32F2F',
    textAlign: 'center',
    fontWeight: '500',
  },
  button: {
    alignItems: 'flex-end',
    flex: 1,
  },
});

export default SurveyCard;
