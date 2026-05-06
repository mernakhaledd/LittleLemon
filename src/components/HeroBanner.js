import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { Colors, Fonts } from '../constants/theme';

const HeroBanner = ({ children }) => {
  return (
    <View style={styles.hero}>
      <Text style={styles.heroTitle}>Little Lemon</Text>
      <Text style={styles.heroSubtitle}>Chicago</Text>
      <View style={styles.heroBody}>
        <Text style={styles.heroDesc}>
          We are a family owned Mediterranean restaurant, focused on traditional
          recipes served with a modern twist.
        </Text>
        <Image
          source={{ uri: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=80' }}
          style={styles.heroImage}
        />
      </View>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  hero: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 24,
  },
  heroTitle: {
    fontFamily: Fonts.markkaziBold,
    fontSize: 48,
    color: Colors.secondary,
    lineHeight: 52,
  },
  heroSubtitle: {
    fontFamily: Fonts.markaziRegular,
    fontSize: 30,
    color: Colors.white,
    marginBottom: 12,
  },
  heroBody: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  heroDesc: {
    flex: 1,
    fontFamily: Fonts.karlaRegular,
    fontSize: 14,
    color: Colors.white,
    lineHeight: 21,
  },
  heroImage: {
    width: 110,
    height: 110,
    borderRadius: 12,
    flexShrink: 0,
  },
});

export default HeroBanner;
