import React, { useEffect, useRef } from 'react'
import { Animated, Easing, View } from 'react-native';

const Loader = () => {
    const bounceValues = [useRef(new Animated.Value(0)).current, useRef(new Animated.Value(0)).current, useRef(new Animated.Value(0)).current];

    useEffect(() => {
        bounceValues.forEach((bounceValue, index) => {
        setTimeout(() => {
            Animated.loop(
            Animated.sequence([
                Animated.timing(bounceValue, {
                toValue: -13, // Move up
                duration: 700,
                easing: Easing.inOut(Easing.ease),
                useNativeDriver: true,
                }),
                Animated.timing(bounceValue, {
                toValue: 0, // Move down
                duration: 700,
                easing: Easing.inOut(Easing.ease),
                useNativeDriver: true,
                }),
            ])
            ).start();
        }, index * 150); // Delays each animation for a wave effect
        });
    }, []);
    return (
        <View style={{ 
              alignSelf: 'flex-start', 
              borderRadius: 10, 
              padding: 10, 
              marginVertical: 5, 
              maxWidth: '80%',
            }}>
           
            <View style={{ flexDirection: "row", justifyContent: "center", alignItems: "center" }}>
                {bounceValues.map((bounceValue, index) => (
                  <Animated.View
                    key={index+1}
                    style={{
                        width: 10,
                        height: 10,
                        marginHorizontal: 3,
                        borderRadius: 5,
                        backgroundColor: "lightgray",
                        transform: [{ translateY: bounceValue }],
                    }}
                  />
                ))}
            </View>
        </View>
    )
}

export default Loader
