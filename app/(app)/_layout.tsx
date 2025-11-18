import {View, Text } from "react-native";
import React from "react";
import { Stack } from "expo-router";
const Layout=()=>{
    const isSignIn= true; 
    return (
      <Stack>
        <Stack.Protected guard={!isSignIn}>
        <Stack.Screen name="(tabs)" options={{headerShown:false}}/>
        </Stack.Protected>
        <Stack.Protected guard={!isSignIn}>
        <Stack.Screen name="sign-in" options={{headerShown:false}}/>
        <Stack.Screen name="sign-up" options={{headerShown:false}}/>
        </Stack.Protected>
      </Stack>
    )
}
export default Layout;