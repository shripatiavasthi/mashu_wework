import AsyncStorage from '@react-native-async-storage/async-storage';

// Sets a string value for given key.
export const storeData = async (key, value) => {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.log(error);
  }
};

// Gets a string value for given key.
export const getData = async key => {
  try {
    const data = await AsyncStorage.getItem(key);
    return data != null ? JSON.parse(data) : null;
  } catch (error) {
    console.log(error);
  }
};
