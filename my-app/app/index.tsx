import React from "react";
import { SafeAreaView, Text, TouchableOpacity, View } from "react-native";
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Login from "./login";
import Terms from "./terms";
import Chat from "./chat";
import { NavigationContainer } from "@react-navigation/native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import store, { AppDispatch } from "@/redux/store";
import { Provider, useDispatch } from "react-redux";
import { setMessageAction } from "@/redux/actions";

const Stack = createNativeStackNavigator();

function Header() {
  const dispatch = useDispatch<AppDispatch>()
  return (
    <SafeAreaView>
      <View
        style={{ 
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          paddingLeft: 16,
          paddingRight: 16,
          paddingBottom: 20,
          borderBottomWidth: 1,
          borderBottomColor: "#D7D7FF",
        }}
      >
        <Text style={{ fontSize: 20, fontWeight: "600" }}>Dawn</Text>
        <View style={{
          flexDirection: "row",
          alignItems: "center",
        }}>
          <TouchableOpacity style={{ marginRight: 16 }}>
            <Text style={{ fontSize: 20 }}>
            📍
            </Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => dispatch(setMessageAction([]))}>
            <Text style={{ fontSize: 20 }}>✕</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

export default function Index() {

  return (
    <SafeAreaProvider>
      <Provider store={store}>
        <NavigationContainer>
          <View style={{ flex: 1 }}>
            <Header />
            {/* <StatusBar hidden /> */}
            <Stack.Navigator 
              initialRouteName="Login"
              screenOptions={{ headerShown: false }}
            >
              <Stack.Screen name="Login" component={Login} />
              <Stack.Screen name="Terms" component={Terms} />
              <Stack.Screen name="Chat" component={Chat} />
            </Stack.Navigator>
          </View>
        </NavigationContainer>
      </Provider>
    </SafeAreaProvider>
  );
}
