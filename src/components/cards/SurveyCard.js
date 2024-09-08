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


  console.log(survey)

  const progress = useMemo(() => answer / questions, [answer, questions]);
  const startDateFormatted = useMemo(
    () => moment.tz(start_date, 'US/Mountain').format('MMM DD, YYYY'),
    [start_date],
  );
  const endDateFormatted = useMemo(
    () => moment.tz(end_date, 'US/Mountain').format('MMM DD, YYYY'),
    [end_date],
  );

  //date difference calculation
  const currentTime = useMemo(() => moment.tz('US/Mountain'), []);
  const endDateMoment = useMemo(
    () => moment.tz(end_date, 'US/Mountain'),
    [end_date],
  );
  const daysLeft = useMemo(
    () => endDateMoment.diff(currentTime, 'days'),
    [endDateMoment, currentTime],
  );
  const isExpired = useMemo(() => daysLeft <= 2, [daysLeft]);

  const handlePress = () => {
    if (answer > 0) {
      onResume();
    } else {
      onStart();
    }
  };

  if (
    (status === 'pending' || status === 'in-progress') &&
    moment.tz(start_date, 'US/Mountain').isBefore(currentTime) &&
    is_active &&
    !is_completed
  ) {
    return (
      <View style={styles.container}>
        <View style={styles.card}>
          <View style={styles.cardContent}>
            <View style={styles.infoContainer}>
              <Text style={styles.title}>{survey_name}</Text>

              <View style={styles.dateContainer}>
                <DateLabel label="Start Date" date={startDateFormatted} />
                <DateLabel label="End Date" date={endDateFormatted} />
              </View>

              {answer > 0 ? (
                <ProgressView
                  progress={progress}
                  answer={answer}
                  questions={questions}
                />
              ) : (
                <NotStartedView questions={questions} />
              )}
            </View>

            <TouchableOpacity style={styles.button} onPress={handlePress}>
              {answer > 0 ? (
                <ResumeIcon width={60} height={60} />
              ) : (
                <StartIcon width={60} height={60} />
              )}
            </TouchableOpacity>
          </View>
        </View>

        {isExpired && (
          <View style={styles.expiryContainer}>
            <Text style={styles.expiryText}>
              {daysLeft === 0 ? 'Expires Today' : `Expires in ${daysLeft} days`}
            </Text>
          </View>
        )}
      </View>
    );
  }
  return null;
};

// Helper components
const DateLabel = ({label, date}) => (
  <View style={styles.dateWrapper}>
    <Text style={styles.dateTextLabel}>{label}</Text>
    <Text style={styles.dateText}>{date}</Text>
  </View>
);

const ProgressView = ({progress, answer, questions}) => (
  <View>
    <ProgressBar progress={progress} color="green" style={styles.progressBar} />
    <Text style={styles.progressText}>
      <Text style={styles.progressTextBold}>{`${answer}/${questions} `}</Text>
      {`${questions > 1 ? 'Questions' : 'Question'} Completed`}
    </Text>
  </View>
);

const NotStartedView = ({questions}) => (
  <View style={styles.notStartedContainer}>
    <Text style={styles.notStartedText}>
      {`${questions} ${questions > 1 ? 'Questions' : 'Question'}`}
    </Text>
  </View>
);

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
    justifyContent: 'space-between',
    padding: 12,
  },
  infoContainer: {
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    fontFamily: 'lato',
    color: '#333333',
  },
  dateContainer: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  dateWrapper: {
    marginRight: 40,
  },
  dateTextLabel: {
    fontSize: 14,
    color: '#757575',
    marginBottom: 4,
  },
  dateText: {
    fontSize: 14,
    color: '#414241',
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
    fontWeight: '700',
  },
  notStartedContainer: {
    backgroundColor: '#E7EFFC',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 8,
    borderRadius: 100,
  },
  notStartedText: {
    fontWeight: '700',
    fontSize: 14,
    color: '#134596',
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
    justifyContent: 'center',
    right: 0,
    bottom: 0,
    top: 0,
  },
});

export default SurveyCard;
