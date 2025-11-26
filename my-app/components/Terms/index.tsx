import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { bulletPoints } from '@/utils/constant';

type Props = {
  readonly navigation: NativeStackNavigationProp<any>;
};

const TermsComponent = ({navigation}: Props)  => {
    const [bottomScroll, setBottomScroll] = useState(false)
    
    const handleScroll = (event: any) => {
      const { layoutMeasurement, contentOffset, contentSize } = event.nativeEvent;
      const scrollPosition = contentOffset.y + layoutMeasurement.height;
      const totalHeight = contentSize.height;
      const threshold = 0.95;
      
      if (scrollPosition >= threshold * totalHeight) {
        setBottomScroll(true);
      }
    };

  

    const handleAgree = () => {
      if (bottomScroll) {
        navigation.navigate('Chat');
      }
    }

    return (
      <View style={styles.container}>
        <ScrollView 
          style={styles.scrollView} 
          onScroll={handleScroll}
          scrollEventThrottle={16}
        >
            <Text style={styles.title}>ResMed | About Dawn</Text>
            <Text style={styles.introText}>
            Hi there, I am Dawn, ResMed's new digital assistant in beta release. If you are in the United States, I can help you with answering some of the questions you may have about ResMed products and services. While I will try my best to answer any questions, you should know that:
            </Text>
            
            {bulletPoints.map((point, index) => (
            <View key={index} style={styles.bulletPoint}>
                <Text style={styles.bulletText}>•</Text>
                <Text style={styles.pointText}>{point}</Text>
            </View>
            ))}
        </ScrollView>
      {!bottomScroll ?
        <View style={styles.bannerContainer}>
            <Text style={styles.bannerText}>Please scroll all the way down to agree</Text>
        </View> : ""}
        <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.button}>
                <Text style={styles.declineButton} onPress={() => navigation.navigate("Login")}>No thanks</Text>
            </TouchableOpacity>
            <TouchableOpacity disabled={!bottomScroll} style={[styles.button, styles.agreeButton]}>
                <Text style={styles.buttonText}  onPress={handleAgree}>I agree</Text>
            </TouchableOpacity>
        </View>
    </View>
  );
};

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    // padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    marginTop: 25,
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'left',
    marginBottom: 20,
  },
  scrollView: {
    flex: 1,
    padding: 20,
  },
  introText: {
    fontSize: 16,
    marginBottom: 20,
    lineHeight: 24,
  },
  bulletPoint: {
    flexDirection: 'row',
    marginBottom: 15,
    paddingRight: 10,
  },
  bulletText: {
    fontSize: 16,
    marginRight: 10,
  },
  pointText: {
    flex: 1,
    fontSize: 16,
    lineHeight: 24,
  },
  bannerContainer: {
    backgroundColor: "red",
  },
  bannerText: {
    color: '#fff',
    textAlign: "center"
  },
  buttonContainer: {
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    marginBottom: 20
  },
  button: {
    flex: 1,
    paddingVertical: 13,
    paddingHorizontal: 35,
    borderRadius: 30,
    marginHorizontal: 10,
  },
  declineButton: {
    fontSize: 16,
    textDecorationLine: "underline"
  },
  agreeButton: {
    backgroundColor: '#D7D8FF',
  },
  buttonText: {
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '400',
  },
});

export default TermsComponent;
