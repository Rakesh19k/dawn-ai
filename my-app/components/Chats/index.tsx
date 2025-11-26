import React, { useEffect, useState } from 'react';
import moment from 'moment';
import { useNavigation } from '@react-navigation/native';
import { VITE_APP_SOCKET_URL } from '@env';
import Svg, { Path } from 'react-native-svg';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet} from 'react-native';
import * as Speech from 'expo-speech';

import { INACTIVITY_PROMPT_MESSAGE, predefinedQuestions, TYPING_PROMPT_MESSAGE } from '@/utils/constant';
import Loader from '../Loader';
import { useDispatch, useSelector } from 'react-redux';
import { setMessageAction, setRelatedQuestionAction } from '@/redux/actions';
import { AppDispatch, RootState } from '@/redux/store';

type ChatThreadProps = {
  socket: WebSocket | null; // Define the prop type here
  setWs: any;
};

const ChatThread: React.FC<ChatThreadProps> = ({ socket, setWs }) => {
  const navigation = useNavigation();
  const socketUrl = VITE_APP_SOCKET_URL
  const scrollViewRef = React.useRef<ScrollView>(null);
  const message = useSelector((state: RootState) => state.chat.messages);
  const dispatch = useDispatch<AppDispatch>();
  const [botMsg, setBotMsg] = useState<any>([])
  const [userInput, setUserInput] = useState<string>('')
  const [responseEnded, setResponseEnded] = useState<boolean>(false)
  const [string, setString] = useState<string>('')
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [divider, setDivider] = useState('')

  useEffect(() => {
    const inactivityTimeout = setTimeout(() => {
      if (userInput.trim() === '' && !divider) {
        setBotMsg((prev: any) => [...prev, INACTIVITY_PROMPT_MESSAGE]);
        setResponseEnded(true);
        setDivider('stepped-away')
      } else {
        setBotMsg((prev: any) => [...prev, TYPING_PROMPT_MESSAGE]);
        setResponseEnded(true);
        setDivider('stepped-away')
      }
    }, 60000); // 60 seconds of inactivity

    return () => clearTimeout(inactivityTimeout);
  }, [userInput]);

  useEffect(() =>{
    if(string) {
      setBotMsg([...botMsg, string])
    }
  },[string])

  useEffect(() => {
    if(responseEnded) {
      if (botMsg?.length > 0) {
        const uniqueId = Date.now();
        let conversation = [
          ...message,
          {
            bot_msg: botMsg?.join(''),
            id: uniqueId,
            time: moment().utc().format('LT'),
            isContinue: false,
            response_time: uniqueId,
            related_question: [],
            divider
          },
        ]
        setString('')
        dispatch(setMessageAction(conversation))
        setBotMsg([])
        setDivider('')
      }
      setResponseEnded(false)
    }
  },[responseEnded])

  const fetched = (userInput: string) => {
    let emitData = {
      action: 'sendMessage',
      message: {
          "user_input": userInput,
          "is_related_question": false,
          "time_stamp": "2025-03-21 13:24:01",
          "email": "dev@bitcot.com",
          "user_id": 1,
          "use_rag": true,
          "conversation_id": null,
          "is_file_uploaded": false,
          "user_speech": "",
          "sttPrompt": "AirSolutions, AutoSe, CPAP Therapy, BiPAP, ResMed AirSense 10, AirSense 11, S9, S10, CPAP Machine, Humidifier, Heated Tube, DreamWear, Mirage FX, CPAP Mask, Full Face Mask, Nasal Mask, Sleep Therapy, Remote Monitoring, AirView, Mask Seal, Oxygen Therapy, Sleep Disordered Breathing, BiLevel Therapy, Adaptive Servo-Ventilation (ASV), CPAP Pressure, Nasal Pillows, Oxygen , ResMed App, Smart Cap, UltraSilent, SmartFit, PrecisionFit, Easy-Breathe, Comfort Gel, QuietAir, Night Balance, Mask Comfort, Tube Cleaning, Reusable Filter, AirCheck, SleepScore, CPAP Cleaner, Sleep Study, Comfort Settings, ResMed Accessories, Mask Liner, HumidX, DreamStation, Ventilation Mode,Sleep Apnea,lucx,copd,ASV",
          "collection_name_str": "openai_embeddings",
          "retriever_type_str": "default",
          "configuration_id": 80,
          "completed": false,
          "websearch": false,
          "s3_url": null,
          "n_image": null,
          message_log: []
      },
    }

    if (socket) {
      if (socket.readyState === WebSocket.OPEN) {
        socket.send(JSON.stringify(emitData));
      } else if (socket.readyState === WebSocket.CLOSED) {
        const newSocket = new WebSocket(socketUrl);
        newSocket.onopen = function () {
          newSocket.send(JSON.stringify(emitData));
        };
        setWs(newSocket);
      }
      socket.onmessage = function (event) {
        const msg = JSON.parse(event.data)
        if(msg.message?.response) {
          if (msg.message.response.includes('<related_question>')) {
            dispatch(setRelatedQuestionAction(msg.message.response))
          } else {
            setString(msg.message?.response)
          }
        } else if (msg?.message?.message_log) {
          setResponseEnded(true)
          setIsLoading(false)
        } else if (msg.message) {
          setIsLoading(false)
          setResponseEnded(true)
        }
        // Handle incoming message here (e.g., update state)
      }
    }
  }

  const handlePress = async () => {
    const uniqueId = Date.now(); // Generate a unique ID based on the current timestamp
    let chat = [
      ...message,
      {
        user_input: userInput?.replace(/\s+/g, ' ').trim(),
        time: moment().format('LT'),
        id: String(uniqueId)
      },
    ];
    dispatch(setMessageAction(chat))
    setIsLoading(true)
    fetched(userInput)
    setUserInput("");

    
    // Scroll to the bottom after adding a new message
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollToEnd({ animated: true });
    }
  }

  const handleQueryPress = async (query: string) => {
    const uniqueId = Date.now(); // Generate a unique ID based on the current timestamp
    let chat = [
      ...message,
      {
        user_input: query?.replace(/\s+/g, ' ').trim(),
        time: moment().format('LT'),
        id: String(uniqueId)
      },
    ];
    dispatch(setMessageAction(chat))
    setIsLoading(true)
    fetched(query)
    setUserInput("");
  }

  
  useEffect(() => {
    const scrollToBottom = () => {
      if (scrollViewRef.current) {
        scrollViewRef.current.scrollToEnd({ animated: true });
      }
    };

    scrollToBottom(); // Scroll to bottom on initial render
    return () => {
      // Clean up the listener if necessary
      // ws.onmessage = null;
    };
  }, [message]);

  const handleMicPress = () => {
    // navigation.navigate('VoiceAi'); // Ensure the route name matches your navigator
  };


  return (
    <View style={styles.container}>
      <ScrollView ref={scrollViewRef} style={styles.chatContainer}>
        <View style={styles.welcomeContainer}>
          <Text style={styles.welcomeText}>Hi there,{'\n'}How can I help?</Text>
        </View>

        {predefinedQuestions?.map((question, index) => (
          <TouchableOpacity 
            key={index+1} 
            style={styles.questionButton}
            disabled={isLoading}
            onPress={() => handleQueryPress(question)}
          >
            <Text style={styles.questionIcon}>💬</Text>
            <Text style={styles.questionText}>{question}</Text>
          </TouchableOpacity>
        ))}
        <View>
          {message?.map((msg: any) => (
            <View key={msg.id}>
              {msg?.divider === 'stepped-away' ? 
                <View style={{
                  marginVertical: 10, 
                }}>
                  <Text style={{ color: '#888', fontSize: 12, alignSelf:"center" }}>
                    ------------ ⏳ Looks like you've stepped away ------------
                  </Text>
                  <Text style={{ color: '#666', fontSize: 14, marginTop: 6, textAlign: "center" }}>{msg.bot_msg}</Text>
                </View>
                : 
                <View style={{ 
                  alignSelf: msg.user_input ? 'flex-end' : 'flex-start', 
                  backgroundColor: msg.user_input ? '#D7D8FF' : '#f0f0f0', 
                  borderRadius: 10, 
                  padding: 10, 
                  marginVertical: 5, 
                  maxWidth: '80%'
                }}>
                  <Text style={{ color: '#000',  marginBottom: 5 }}>{msg?.user_input}</Text>
                  <Text style={{ color: '#000', marginBottom: 5, marginTop: -20 }}>{msg?.bot_msg}</Text>
                  <View style={styles.bottomWrapper}>
                    <Text style={{ color: '#888', fontSize: 10}}>{msg?.time}</Text>
                    {!msg?.user_input && 
                      <TouchableOpacity style={styles.speakButton} onPress={() => Speech.speak(msg?.bot_msg)}>
                        <Svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                          <Path d="M19.011 6C19.9362 6.70287 20.6863 7.61019 21.2028 8.65105C21.7192 9.6919 21.9879 10.8381 21.9879 12C21.9879 13.1619 21.7192 14.3081 21.2028 15.349C20.6863 16.3898 19.9362 17.2971 19.011 18" stroke="#868379" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></Path>
                          <Path d="M17.011 8.5C19.689 10.447 19.68 13.56 17.011 15.5" stroke="#868379" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></Path>
                          <Path d="M14.511 3.5C12.8767 3.50047 11.2772 3.97246 9.90453 4.85934C8.53182 5.74622 7.44414 7.01033 6.77199 8.5H4.51099C3.84795 8.5 3.21206 8.76339 2.74322 9.23223C2.27438 9.70107 2.01099 10.337 2.01099 11V13C2.01099 13.663 2.27438 14.2989 2.74322 14.7678C3.21206 15.2366 3.84795 15.5 4.51099 15.5H6.77199C7.44414 16.9897 8.53182 18.2538 9.90453 19.1407C11.2772 20.0275 12.8767 20.4995 14.511 20.5C14.6436 20.5 14.7708 20.4473 14.8645 20.3536C14.9583 20.2598 15.011 20.1326 15.011 20V4C15.011 3.86739 14.9583 3.74021 14.8645 3.64645C14.7708 3.55268 14.6436 3.5 14.511 3.5Z" stroke="#868379" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></Path>
                        </Svg>
                      </TouchableOpacity>
                    }
                  </View>
                </View>
                }
            </View>
          ))}
          {isLoading ?  
            <Loader />
          : ""}
        </View>
      </ScrollView>

      <View style={styles.bottomContainer}>
        <Text style={styles.disclaimerText}>
          Dawn uses generative AI to provide responses and can make mistakes. Always consult a qualified health provider for medical advice. You can view what else you should know about Dawn Here.
        </Text>

        <View style={styles.inputContainer}>
          {/* Mic icon */}
          <TouchableOpacity onPress={handleMicPress}>
            <Svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
            >
              <Path
                d="M12 14C13.6569 14 15 12.6569 15 11V5C15 3.34315 13.6569 2 12 2C10.3431 2 9 3.34315 9 5V11C9 12.6569 10.3431 14 12 14Z"
                fill="#888"
              />
              <Path
                d="M19 11C19 14.3137 16.3137 17 13 17H11C7.68629 17 5 14.3137 5 11H3C3 15.4183 6.58172 19 11 19V22H13V19C17.4183 19 21 15.4183 21 11H19Z"
                fill="#888"
              />
            </Svg>
          </TouchableOpacity>

          {/* Text input */}
          <TextInput
            style={styles.input}
            value={userInput}
            onChangeText={setUserInput}
            placeholder="Type your message..."
            multiline
          />

          {/* Send button */}
          <TouchableOpacity 
            onPress={handlePress} 
            style={[styles.sendButton, { backgroundColor: userInput && !isLoading ? 'rgb(215, 216, 255)' : '#e0e0e0' }]} 
            disabled={isLoading}
          >
            <View>
              <Svg width="25" height="25" viewBox="0 0 25 25" fill="none">
                <Path
                  d="M3.80554 23.2593V4.74075L25.7963 14L3.80554 23.2593ZM5.54165 20.5683L21.2824 14L5.54165 7.34492V12.206L12.544 14L5.54165 15.7361V20.5683Z"
                  fill="#B7B7B8"
                />
              </Svg>
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default ChatThread;

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  chatContainer: {
    flex: 1,
    padding: 16,
  },
  welcomeContainer: {
    marginTop: 30,
    marginBottom: 24,
  },
  welcomeText: {
    fontSize: 30,
    fontWeight: "500",
    color: '#333',
    textAlign: 'center',
  },
  questionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
    borderRadius: 40,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: '#D7D7FF',
  },
  questionIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  questionText: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  bottomContainer: {
    padding: 16,
    borderTopColor: '#e0e0e0',
  },
  disclaimerText: {
    fontSize: 12,
    color: '#666',
    marginBottom: 16,
    lineHeight: 13,
    textAlign: "center"
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 50,
    padding: 4,
    marginBottom: 20
  },
  input: {
    flex: 1,
    fontSize: 16,
    padding: 8,
    maxHeight: 100,
  },
  sendButton: {
    borderRadius: 50,
    padding: 10,
    marginLeft: 8,
    alignItems: "center"
  },
  sendButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: "center"
  },
  bottomWrapper: {
    flexDirection: 'row',
    display: 'flex',
    alignItems: 'center',
    justifyContent: "space-between"
  },
  speakButton: {
    marginLeft: 14
  }
});
