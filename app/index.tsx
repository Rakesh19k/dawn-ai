// import React from "react";
// import { StatusBar, Text, TouchableOpacity, View } from "react-native";
// import { createNativeStackNavigator } from '@react-navigation/native-stack';
// import Login from "./login";
// import Terms from "./terms";
// import Chat from "./chat";

// const Stack = createNativeStackNavigator();

// function Header() {
//   return (
//     <View
//       style={{ 
//         flexDirection: "row",
//         justifyContent: "space-between",
//         alignItems: "center",
//         paddingLeft: 16,
//         paddingRight: 16,
//         paddingBottom: 20,
//         borderBottomWidth: 1,
//         borderBottomColor: "#D7D7FF",
//       }}
//     >
//       <Text style={{ fontSize: 20, fontWeight: "600" }}>Dawn</Text>
//       <View style={{
//         flexDirection: "row",
//         alignItems: "center",
//       }}>
//         <TouchableOpacity style={{ marginRight: 16 }}>
//           <Text style={{ fontSize: 20 }}>
//           📍
//           </Text>
//         </TouchableOpacity>
//         <TouchableOpacity>
//           <Text style={{ fontSize: 20 }}>✕</Text>
//         </TouchableOpacity>
//       </View>
//   </View>
//   );
// }

// export default function Index() {

//   return (
//     // <NavigationContainer>
//       <View style={{ flex: 1 }}>
//         <Header />
//         <StatusBar hidden />
//         <Stack.Navigator 
//           initialRouteName="Login"
//           screenOptions={{ headerShown: false }}
//         >
//           <Stack.Screen name="Login" component={Login} />
//           <Stack.Screen name="Terms" component={Terms} />
//           <Stack.Screen name="Chat" component={Chat} />
//         </Stack.Navigator>
//       </View>
//     //  </NavigationContainer>
//   );
// }

import React from "react";
import { Text, View } from "react-native";

export default function Index() {
  console.log("app/index.tsx is loaded!");

  return (
    <View>
      <Text>Hello, Expo!</Text>
    </View>
  );
}
