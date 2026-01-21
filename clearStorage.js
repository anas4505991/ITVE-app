import AsyncStorage from '@react-native-async-storage/async-storage';

// Run this once to clear all cached data
export const clearAllStorage = async () => {
  try {
    await AsyncStorage.clear();
    console.log('Storage cleared successfully');
    return true;
  } catch (error) {
    console.error('Error clearing storage:', error);
    return false;
  }
};

// Call this function
clearAllStorage();
