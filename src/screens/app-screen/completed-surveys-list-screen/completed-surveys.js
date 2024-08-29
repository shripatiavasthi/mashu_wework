import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {useHeader} from '../../../components/header/header-context';
import {useFocusEffect} from '@react-navigation/native';

const CompletedSurveys = () => {
  const {setHeaderConfig} = useHeader();

  useFocusEffect(
    React.useCallback(() => {
      setHeaderConfig(prevConfig => ({
        ...prevConfig,
        showBack: true,
      }));
    }, [setHeaderConfig]),
  );

  return (
    <View>
      <Text>completed-surveys</Text>
    </View>
  );
};

export default CompletedSurveys;

const styles = StyleSheet.create({});
