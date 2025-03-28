import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import LoginComponent from '@/components/Login';


export default function Login() {
  const navigation = useNavigation<NativeStackNavigationProp<any>>();
  return (
    <LoginComponent navigation={navigation} />
  );
}
