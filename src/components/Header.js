import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Colors, Fonts } from '../constants/theme';

const LemonLogo = () => (
  <View style={styles.logoContainer}>
    <View style={styles.lemonIcon}>
      <View style={styles.lemonOuter} />
      <View style={styles.lemonInner} />
    </View>
    <Text style={styles.logoText}>LITTLE LEMON</Text>
  </View>
);

const Header = ({ showBack, showAvatar, onBackPress, onAvatarPress, avatarInitials, avatarUri }) => {
  return (
    <View style={styles.header}>
      {/* Left slot */}
      <View style={styles.slot}>
        {showBack && (
          <TouchableOpacity style={styles.backBtn} onPress={onBackPress} activeOpacity={0.8}>
            <Text style={styles.backArrow}>{'←'}</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Center logo */}
      <LemonLogo />

      {/* Right slot */}
      <View style={styles.slot}>
        {showAvatar && (
          <TouchableOpacity style={styles.avatarBtn} onPress={onAvatarPress} activeOpacity={0.8}>
            {avatarUri ? (
              <Image source={{ uri: avatarUri }} style={styles.avatarImg} />
            ) : (
              <Text style={styles.avatarInitials}>{avatarInitials || '?'}</Text>
            )}
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: Colors.white,
    borderBottomWidth: 0.5,
    borderBottomColor: '#eee',
  },
  slot: {
    width: 44,
    alignItems: 'center',
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  lemonIcon: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lemonOuter: {
    position: 'absolute',
    width: 26,
    height: 32,
    borderRadius: 13,
    backgroundColor: Colors.secondary,
    transform: [{ rotate: '-10deg' }],
  },
  lemonInner: {
    position: 'absolute',
    width: 16,
    height: 22,
    borderRadius: 8,
    backgroundColor: '#EAC200',
    opacity: 0.6,
    transform: [{ rotate: '-10deg' }],
  },
  logoText: {
    fontFamily: Fonts.markkaziBold,
    fontSize: 20,
    color: Colors.primary,
    letterSpacing: 1,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backArrow: {
    color: Colors.white,
    fontSize: 18,
    fontWeight: '700',
  },
  avatarBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: Colors.primary,
    overflow: 'hidden',
  },
  avatarImg: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  avatarInitials: {
    color: Colors.white,
    fontFamily: Fonts.karlaBold,
    fontSize: 14,
    fontWeight: '700',
  },
});

export default Header;
