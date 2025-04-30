import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  TouchableHighlight,
} from 'react-native';
import RenderHTML from 'react-native-render-html';

const {width} = Dimensions.get('window');

const NotificationItem = ({title, description, time, isRead, onPress}) => {
  return (
    <TouchableHighlight
      style={[styles.container, isRead ? styles.read : styles.unread]}
      onPress={onPress}
      underlayColor="#EDF4FE">
      <View>
        <View style={styles.header}>
          <Text style={styles.title} numberOfLines={1}>
            {title}
          </Text>
          <Text style={styles.time}>{time}</Text>
        </View>
        <View style={styles.description}>
          <RenderHTML
            contentWidth={width}
            source={{html: description}}
            defaultTextProps={{numberOfLines: 1}}
            tagsStyles={{
              p: {
                margin: 0,
                padding: 0,
                fontSize: 14,
                lineHeight: 22,
                color: '#666666',
                fontFamily: 'lato',
              },
            }}
          />
        </View>
      </View>
    </TouchableHighlight>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    borderRadius: 5,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontWeight: 'bold',
    fontSize: 16,
    paddingBottom: 8,
    fontFamily: 'lato',
    color: '#414241',
    width: '80%',
  },
  time: {
    color: '#414241',
    fontFamily: 'lato',
    fontSize: 14,
  },
  description: {
    marginTop: 5,
    fontSize: 14,
    minheight: 20,
    lineHeight: 19,
    color: '#666666',
    fontFamily: 'lato',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap', // Ensure content doesn’t wrap
  },
  unread: {
    backgroundColor: '#EDF4FE',
    borderBottomColor: '#B9BEC1',
    borderBottomWidth: 1,
  },
  read: {
    backgroundColor: 'white',
    borderBottomColor: '#B9BEC1',
    borderBottomWidth: 1,
  },
});

export default NotificationItem;
