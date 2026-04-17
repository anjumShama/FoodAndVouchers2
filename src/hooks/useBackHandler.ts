import { useEffect } from 'react';
import { BackHandler } from 'react-native';

const useBackHandler = (callback: () => boolean) => {
  useEffect(() => {
    const subscription = BackHandler.addEventListener(
      'hardwareBackPress',
      callback
    );

    return () => subscription.remove();
  }, [callback]);
};

export default useBackHandler;