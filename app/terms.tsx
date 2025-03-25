import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import TermsComponent from '@/components/Terms';

const Terms = ()  => {
    const navigation = useNavigation<NativeStackNavigationProp<any>>();

    return (
        <TermsComponent navigation={navigation} />
  );
};


export default Terms; 