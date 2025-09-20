/* eslint-disable react-native/no-inline-styles */
import React, {useState} from 'react';

import {SafeAreaView, Text, Button} from 'react-native';
import methods from './myNativeModule';

const App = (): JSX.Element => {
  const [id, setId] = useState('Press the button to get The ID');

  const getId = async () => {
    const phoneId = await methods.getPhoneId();

    if (phoneId) {
      setId(phoneId);
    }
  };

  return (
    <SafeAreaView
      style={{
        flex: 1,
      }}>
      <Text>{id}</Text>
      <Button title="Get Id" onPress={getId} />
    </SafeAreaView>
  );
};

export default App;
