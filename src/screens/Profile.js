import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Image,
  Alert,
  Switch,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as ImagePicker from 'expo-image-picker';
import { StatusBar } from 'expo-status-bar';
import Header from '../components/Header';
import { Colors, Fonts } from '../constants/theme';

const Profile = ({ navigation }) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [avatarUri, setAvatarUri] = useState('');

  // Email notification toggles
  const [notifOrders, setNotifOrders] = useState(true);
  const [notifPassword, setNotifPassword] = useState(true);
  const [notifOffers, setNotifOffers] = useState(true);
  const [notifNewsletter, setNotifNewsletter] = useState(true);

  // Snapshot for discard
  const [snapshot, setSnapshot] = useState({});

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const keys = [
        'firstName', 'lastName', 'email', 'phone', 'avatarUri',
        'notifOrders', 'notifPassword', 'notifOffers', 'notifNewsletter',
      ];
      const pairs = await AsyncStorage.multiGet(keys);
      const data = Object.fromEntries(pairs);

      const fn = data.firstName || '';
      const ln = data.lastName || '';
      const em = data.email || '';
      const ph = data.phone || '';
      const av = data.avatarUri || '';
      const no = data.notifOrders !== 'false';
      const np = data.notifPassword !== 'false';
      const nof = data.notifOffers !== 'false';
      const nn = data.notifNewsletter !== 'false';

      setFirstName(fn);
      setLastName(ln);
      setEmail(em);
      setPhone(ph);
      setAvatarUri(av);
      setNotifOrders(no);
      setNotifPassword(np);
      setNotifOffers(nof);
      setNotifNewsletter(nn);

      setSnapshot({ fn, ln, em, ph, av, no, np, nof, nn });
    } catch (e) {
      console.log('Error loading profile', e);
    }
  };

  const saveChanges = async () => {
    try {
      await AsyncStorage.multiSet([
        ['firstName', firstName.trim()],
        ['lastName', lastName.trim()],
        ['email', email.trim()],
        ['phone', phone.trim()],
        ['avatarUri', avatarUri],
        ['notifOrders', String(notifOrders)],
        ['notifPassword', String(notifPassword)],
        ['notifOffers', String(notifOffers)],
        ['notifNewsletter', String(notifNewsletter)],
      ]);
      setSnapshot({
        fn: firstName.trim(), ln: lastName.trim(),
        em: email.trim(), ph: phone.trim(),
        av: avatarUri, no: notifOrders, np: notifPassword,
        nof: notifOffers, nn: notifNewsletter,
      });
      Alert.alert('Saved', 'Your changes have been saved successfully.');
    } catch (e) {
      Alert.alert('Error', 'Could not save changes. Please try again.');
    }
  };

  const discardChanges = () => {
    setFirstName(snapshot.fn || '');
    setLastName(snapshot.ln || '');
    setEmail(snapshot.em || '');
    setPhone(snapshot.ph || '');
    setAvatarUri(snapshot.av || '');
    setNotifOrders(snapshot.no ?? true);
    setNotifPassword(snapshot.np ?? true);
    setNotifOffers(snapshot.nof ?? true);
    setNotifNewsletter(snapshot.nn ?? true);
  };

  const logout = () => {
    Alert.alert(
      'Log out',
      'Are you sure you want to log out? All your data will be cleared.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Log out',
          style: 'destructive',
          onPress: async () => {
            try {
              await AsyncStorage.clear();
              navigation.replace('Onboarding');
            } catch (e) {
              Alert.alert('Error', 'Could not log out. Please try again.');
            }
          },
        },
      ]
    );
  };

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Please allow access to your photo library.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });
    if (!result.canceled) {
      setAvatarUri(result.assets[0].uri);
    }
  };

  const removeImage = () => setAvatarUri('');

  const initials =
    (firstName?.[0]?.toUpperCase() || '') + (lastName?.[0]?.toUpperCase() || '') || '?';

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <Header
        showBack
        onBackPress={() => navigation.goBack()}
        showAvatar
        onAvatarPress={() => {}}
        avatarInitials={initials}
        avatarUri={avatarUri}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.sectionTitle}>Personal information</Text>

        {/* Avatar */}
        <Text style={styles.avatarLabel}>Avatar</Text>
        <View style={styles.avatarRow}>
          {avatarUri ? (
            <Image source={{ uri: avatarUri }} style={styles.avatarImage} />
          ) : (
            <View style={styles.avatarPlaceholder}>
              <Text style={styles.avatarInitials}>{initials}</Text>
            </View>
          )}
          <View style={styles.avatarBtns}>
            <TouchableOpacity style={styles.btnChange} onPress={pickImage} activeOpacity={0.8}>
              <Text style={styles.btnChangeText}>Change</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.btnRemove} onPress={removeImage} activeOpacity={0.8}>
              <Text style={styles.btnRemoveText}>Remove</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.divider} />

        {/* Fields */}
        <View style={styles.field}>
          <Text style={styles.fieldLabel}>First name</Text>
          <TextInput
            style={styles.input}
            value={firstName}
            onChangeText={setFirstName}
            placeholder="First name"
            placeholderTextColor={Colors.placeholder}
            autoCapitalize="words"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.fieldLabel}>Last name</Text>
          <TextInput
            style={styles.input}
            value={lastName}
            onChangeText={setLastName}
            placeholder="Last name"
            placeholderTextColor={Colors.placeholder}
            autoCapitalize="words"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.fieldLabel}>Email</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            placeholder="Email address"
            placeholderTextColor={Colors.placeholder}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.fieldLabel}>Phone number</Text>
          <TextInput
            style={styles.input}
            value={phone}
            onChangeText={setPhone}
            placeholder="(217) 555-0113"
            placeholderTextColor={Colors.placeholder}
            keyboardType="phone-pad"
          />
        </View>

        {/* Email Notifications */}
        <Text style={styles.notifTitle}>Email notifications</Text>

        <CheckboxRow
          label="Order statuses"
          value={notifOrders}
          onToggle={() => setNotifOrders((v) => !v)}
        />
        <CheckboxRow
          label="Password changes"
          value={notifPassword}
          onToggle={() => setNotifPassword((v) => !v)}
        />
        <CheckboxRow
          label="Special offers"
          value={notifOffers}
          onToggle={() => setNotifOffers((v) => !v)}
        />
        <CheckboxRow
          label="Newsletter"
          value={notifNewsletter}
          onToggle={() => setNotifNewsletter((v) => !v)}
        />

        {/* Logout */}
        <TouchableOpacity style={styles.logoutBtn} onPress={logout} activeOpacity={0.85}>
          <Text style={styles.logoutText}>Log out</Text>
        </TouchableOpacity>

        {/* Action buttons */}
        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.btnDiscard} onPress={discardChanges} activeOpacity={0.8}>
            <Text style={styles.btnDiscardText}>Discard changes</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.btnSave} onPress={saveChanges} activeOpacity={0.8}>
            <Text style={styles.btnSaveText}>Save changes</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const CheckboxRow = ({ label, value, onToggle }) => (
  <TouchableOpacity style={styles.checkboxRow} onPress={onToggle} activeOpacity={0.7}>
    <View style={[styles.checkbox, value && styles.checkboxChecked]}>
      {value && <Text style={styles.checkmark}>✓</Text>}
    </View>
    <Text style={styles.checkboxLabel}>{label}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 40,
    paddingTop: 16,
  },
  sectionTitle: {
    fontFamily: Fonts.karlaBold,
    fontSize: 20,
    color: Colors.black,
    marginBottom: 16,
  },
  avatarLabel: {
    fontFamily: Fonts.karlaRegular,
    fontSize: 13,
    color: Colors.midGray,
    marginBottom: 8,
  },
  avatarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 16,
  },
  avatarImage: {
    width: 64,
    height: 64,
    borderRadius: 32,
  },
  avatarPlaceholder: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitials: {
    fontFamily: Fonts.karlaBold,
    fontSize: 22,
    color: Colors.white,
  },
  avatarBtns: {
    flexDirection: 'row',
    gap: 10,
  },
  btnChange: {
    paddingVertical: 9,
    paddingHorizontal: 18,
    backgroundColor: Colors.primary,
    borderRadius: 6,
  },
  btnChangeText: {
    fontFamily: Fonts.karlaBold,
    fontSize: 13,
    color: Colors.white,
  },
  btnRemove: {
    paddingVertical: 9,
    paddingHorizontal: 18,
    borderWidth: 1.5,
    borderColor: Colors.primary,
    borderRadius: 6,
    backgroundColor: Colors.white,
  },
  btnRemoveText: {
    fontFamily: Fonts.karlaBold,
    fontSize: 13,
    color: Colors.primary,
  },
  divider: {
    height: 0.5,
    backgroundColor: '#eee',
    marginBottom: 14,
  },
  field: {
    marginBottom: 14,
  },
  fieldLabel: {
    fontFamily: Fonts.karlaRegular,
    fontSize: 13,
    color: Colors.darkGray,
    marginBottom: 5,
  },
  input: {
    borderWidth: 1.5,
    borderColor: Colors.inputBorder,
    borderRadius: 8,
    paddingVertical: 11,
    paddingHorizontal: 14,
    fontFamily: Fonts.karlaRegular,
    fontSize: 15,
    color: Colors.black,
    backgroundColor: Colors.white,
  },
  notifTitle: {
    fontFamily: Fonts.karlaBold,
    fontSize: 16,
    color: Colors.black,
    marginTop: 8,
    marginBottom: 10,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 10,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.white,
  },
  checkboxChecked: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  checkmark: {
    color: Colors.white,
    fontSize: 13,
    fontWeight: '700',
  },
  checkboxLabel: {
    fontFamily: Fonts.karlaRegular,
    fontSize: 14,
    color: Colors.black,
  },
  logoutBtn: {
    backgroundColor: Colors.secondary,
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 12,
  },
  logoutText: {
    fontFamily: Fonts.karlaBold,
    fontSize: 16,
    color: Colors.black,
  },
  actionRow: {
    flexDirection: 'row',
    gap: 10,
  },
  btnDiscard: {
    flex: 1,
    paddingVertical: 12,
    borderWidth: 1.5,
    borderColor: Colors.primary,
    borderRadius: 8,
    alignItems: 'center',
    backgroundColor: Colors.white,
  },
  btnDiscardText: {
    fontFamily: Fonts.karlaBold,
    fontSize: 14,
    color: Colors.primary,
  },
  btnSave: {
    flex: 1,
    paddingVertical: 12,
    backgroundColor: Colors.primary,
    borderRadius: 8,
    alignItems: 'center',
  },
  btnSaveText: {
    fontFamily: Fonts.karlaBold,
    fontSize: 14,
    color: Colors.white,
  },
});

export default Profile;
