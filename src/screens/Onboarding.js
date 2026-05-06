import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StatusBar } from 'expo-status-bar';
import Header from '../components/Header';
import HeroBanner from '../components/HeroBanner';
import { Colors, Fonts } from '../constants/theme';

const Onboarding = ({ navigation }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const isValidEmail = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
  const isNextEnabled = name.trim().length > 0 && isValidEmail(email.trim());

  const handleNext = async () => {
    try {
      const parts = name.trim().split(' ');
      const firstName = parts[0] || '';
      const lastName = parts.slice(1).join(' ') || '';

      await AsyncStorage.multiSet([
        ['firstName', firstName],
        ['lastName', lastName],
        ['email', email.trim()],
        ['phone', ''],
        ['avatarUri', ''],
        ['notifOrders', 'true'],
        ['notifPassword', 'true'],
        ['notifOffers', 'true'],
        ['notifNewsletter', 'true'],
      ]);
      navigation.replace('Home');
    } catch (e) {
      Alert.alert('Error', 'Could not save your data. Please try again.');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <StatusBar style="dark" />
      <Header />
      <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <HeroBanner />
        <View style={styles.form}>
          <Text style={styles.welcome}>
            Let's get to know you! Fill in your details to get started.
          </Text>

          <Text style={styles.label}>
            Name <Text style={styles.required}>*</Text>
          </Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your name"
            placeholderTextColor={Colors.placeholder}
            value={name}
            onChangeText={setName}
            autoCapitalize="words"
            returnKeyType="next"
          />

          <Text style={styles.label}>
            Email <Text style={styles.required}>*</Text>
          </Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your email address"
            placeholderTextColor={Colors.placeholder}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="done"
            onSubmitEditing={isNextEnabled ? handleNext : undefined}
          />

          <TouchableOpacity
            style={[styles.nextBtn, !isNextEnabled && styles.nextBtnDisabled]}
            onPress={handleNext}
            disabled={!isNextEnabled}
            activeOpacity={0.85}
          >
            <Text style={styles.nextBtnText}>Next</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  form: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 40,
  },
  welcome: {
    fontFamily: Fonts.karlaRegular,
    fontSize: 15,
    color: Colors.darkGray,
    marginBottom: 24,
    lineHeight: 22,
  },
  label: {
    fontFamily: Fonts.karlaBold,
    fontSize: 14,
    color: Colors.primary,
    marginBottom: 6,
  },
  required: {
    color: 'red',
  },
  input: {
    borderWidth: 1.5,
    borderColor: Colors.inputBorder,
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 14,
    fontFamily: Fonts.karlaRegular,
    fontSize: 15,
    color: Colors.black,
    marginBottom: 18,
    backgroundColor: Colors.white,
  },
  nextBtn: {
    backgroundColor: Colors.secondary,
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  nextBtnDisabled: {
    opacity: 0.4,
  },
  nextBtnText: {
    fontFamily: Fonts.karlaBold,
    fontSize: 16,
    color: Colors.black,
  },
});

export default Onboarding;
