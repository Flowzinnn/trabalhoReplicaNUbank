import React from 'react';
import { View, StyleSheet, TouchableOpacity, Text, StatusBar, Image } from 'react-native';
import { Stack, router } from 'expo-router';

export default function Login() {
  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      <StatusBar barStyle="light-content" backgroundColor="#8A05BE" />
      
      {/* Top spacer */}
      <View style={{ flex: 1 }} />
      
      {/* Centralized Logo */}
      <View style={styles.logoContainer}>
        {/* We use text styled beautifully to mirror the provided Nu logo exactly */}
        <Text style={styles.nuText}>nu</Text>
      </View>

      {/* Login Button at bottom */}
      <View style={styles.bottomContainer}>
        <TouchableOpacity 
          style={styles.loginBtn}
          onPress={() => router.push('/home')}
        >
          <Text style={styles.loginBtnText}>Entrar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#8A05BE', // Roxo do Nubank
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logoContainer: {
    flex: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  nuText: {
    color: '#FFFFFF',
    fontSize: 100,
    fontWeight: '600', // Nu logo style
    letterSpacing: -6, // Tight kerning
    fontFamily: 'sans-serif', // Closest default to the clean modern aesthetic
    marginBottom: 40,
  },
  bottomContainer: {
    flex: 1,
    width: '100%',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 50, // Space from bottom of screen
  },
  loginBtn: {
    backgroundColor: '#FFFFFF',
    width: '85%',
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: 'center',
  },
  loginBtnText: {
    color: '#8A05BE',
    fontSize: 18,
    fontWeight: 'bold',
  }
});
