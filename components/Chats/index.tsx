import { predefinedQuestions } from '@/utils/constant';
import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, ViewBase } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import moment from 'moment';
import { VITE_APP_SOCKET_URL } from '@env';

type ChatThreadProps = {
  socket: WebSocket | null; // Define the prop type here
  setWs: any;
};

const ChatThread: React.FC<ChatThreadProps> = ({ socket, setWs }) => {
  const socketUrl = VITE_APP_SOCKET_URL
  const scrollViewRef = React.useRef<ScrollView>(null);
  const [message, setMessage] = useState<any>([]);
  const [botMsg, setBotMsg] = useState<any>([])
  const [userInput, setUserInput] = useState<string>('')
  const [responseEnded, setResponseEnded] = useState<boolean>(false)
  const [string, setString] = useState<string>('')

  useEffect(() =>{
    if(string) {
      setBotMsg([...botMsg, string])
    }
  },[string])
  console.log(botMsg)

  useEffect(() => {
    if(responseEnded) {
      if (botMsg?.length > 0) {
        const uniqueId = Date.now();
        let conversation = [
          ...message,
          {
            bot_msg: botMsg.join(''),
            id: uniqueId,
            time: moment().utc().format('LT'),
            isContinue: false,
            response_time: uniqueId,
            related_question: [],
          },
        ]
        setString('')
        setMessage(conversation)
        setBotMsg([])
      }
      setResponseEnded(false)
    }
  },[responseEnded])

  const fetched = (userInput: string) => {
    let emitData = {
      action: 'sendMessage',
      message: {
        // userInput: userInput,
        // time_stamp: moment().utc().format('YYYY-MM-DD HH:mm:ss'),
        // email: 'syed@bitcot.com',
        // user_id: '1',
        // use_rag: false,
        // conversation_id: null,
        // is_file_uploaded: false,
        // retriever_type_str: 'default',
        // completed: false,
        // message_log: []
        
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
          "n_image": null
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
          // console.log(msg.message?.response)
          setString(msg.message?.response)
        } else if (msg.message.message_log) {
          setResponseEnded(true)
        } else if (msg.message) {
          setResponseEnded(true)
        } else {
          setResponseEnded(true)
        }
        // Handle incoming message here (e.g., update state)
      }
    }
  }

  const handlePress = () => {
    const uniqueId = Date.now(); // Generate a unique ID based on the current timestamp
    let chat = [
      ...message,
      {
        user_input: userInput?.replace(/\s+/g, ' ').trim(),
        time: moment().format('LT'),
        id: String(uniqueId)
      },
    ];
    setMessage(chat);
    fetched(userInput)
    setUserInput("");

    
    // Scroll to the bottom after adding a new message
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollToEnd({ animated: true });
    }
  }

// console.log(message)

  useEffect(() => {
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollToEnd({ animated: true });
    }
  }, [message]);

  return (
    <View style={styles.container}>
      <ScrollView ref={scrollViewRef} style={styles.chatContainer}>
        <View style={styles.welcomeContainer}>
          <Text style={styles.welcomeText}>Hi there,{'\n'}How can I help?</Text>
        </View>

        {predefinedQuestions.map((question, index) => (
          <TouchableOpacity 
            key={index} 
            style={styles.questionButton}
            // onPress={() => {
            //   setMessage([question]);
            // }}
          >
            <Text style={styles.questionIcon}>💬</Text>
            <Text style={styles.questionText}>{question}</Text>
          </TouchableOpacity>
        ))}
        <View style={{
            marginBottom: 60
        }}>
          {message.map((msg: any) => (
            <View key={msg.id} style={{ 
              alignSelf: msg.user_input ? 'flex-end' : 'flex-start', 
              backgroundColor: msg.user_input ? '#D7D8FF' : '#f0f0f0', 
              borderRadius: 10, 
              padding: 10, 
              marginVertical: 5, 
              maxWidth: '80%',
            }}>
              <Text style={{ color: '#000' }}>{msg?.user_input}</Text>
              <Text style={{ color: '#000' }}>{msg?.bot_msg}</Text>
              <Text style={{ color: '#888', fontSize: 10 }}>{msg?.time}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={styles.bottomContainer}>
        <Text style={styles.disclaimerText}>
          Dawn uses generative AI to provide responses and can make mistakes. Always consult a qualified health provider for medical advice. You can view what else you should know about Dawn Here.
        </Text>

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            value={userInput}
            onChangeText={setUserInput}
            placeholder="Type your message..."
            multiline
          />
          <TouchableOpacity onPress={handlePress} style={[styles.sendButton, { backgroundColor: userInput ? 'rgb(215, 216, 255)' : '#e0e0e0' }]}>
            <View>
                <Svg
                    width="25"
                    height="25"
                    viewBox="0 0 25 25"
                    fill="none"
                >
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
    // borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  disclaimerText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
    lineHeight: 20,
    textAlign: "center"
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 50,
    padding: 4,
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
});
