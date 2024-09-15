// components/SurveyCard.js
import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import CheckIcon from '../../../assets/images/imports/icons/Completed.svg';

const CompletedSurveyCard = ({title, submittedOn, questionsAttempted}) => {
  return (
    <View style={styles.cardContainer}>
      <View style={styles.cardContent}>
        <View style={styles.textContainer}>
          <Text style={styles.title} numberOfLines={1}>
            {title}
          </Text>
          <Text
            style={styles.submittedOn}>{`Submitted on: ${submittedOn}`}</Text>
          <View style={styles.questionsButton}>
            <Text style={styles.questionsText}>{questionsAttempted}</Text>
          </View>
        </View>
        <CheckIcon width={40} height={40} style={styles.icon} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    borderRadius: 8,
    padding: 16,
    marginVertical: 8,
    height: 117,
    borderColor: '#D3D3D3',
    borderWidth: 1,
  },
  cardContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#414241',
    fontFamily: 'lato',
    marginBottom: 4,
  },
  submittedOn: {
    fontSize: 14,
    color: '#666666',
    fontFamily: 'lato',
    marginBottom: 8,
  },
  questionsButton: {
    backgroundColor: '#EDF4FE',
    borderRadius: 12,
    marginTop: 10,
    paddingVertical: 4,
    paddingHorizontal: 8,
    alignSelf: 'flex-start',
  },
  questionsText: {
    fontSize: 14,
    color: '#134596',
    fontStyle: 'italic',
    fontWeight: '600',
    fontFamily: 'lato',
  },
  icon: {
    marginLeft: 12,
  },
});

export default CompletedSurveyCard;
