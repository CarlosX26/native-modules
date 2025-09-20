/* eslint-disable prettier/prettier */
import {NativeModules} from 'react-native';

const {MyNativeModule} = NativeModules;

const methods = {
  getPhoneId: async () => {
    try {
      const id = await MyNativeModule.getPhoneId();
      return 'ID' + id;
    } catch (error) {
      console.error(error);
    }
  },
};

export default methods;
