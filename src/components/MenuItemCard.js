import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors, Fonts } from '../constants/theme';

const MenuItemCard = ({ item }) => {
  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.7}>
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.description} numberOfLines={2}>
          {item.description}
        </Text>
        <Text style={styles.price}>${item.price}</Text>
      </View>
      <Image
        source={{ uri: item.image }}
        style={styles.image}
        resizeMode="cover"
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderTopWidth: 0.5,
    borderTopColor: '#EDEFEE',
    gap: 12,
  },
  info: {
    flex: 1,
  },
  name: {
    fontFamily: Fonts.karlaBold,
    fontSize: 16,
    color: Colors.black,
    marginBottom: 4,
  },
  description: {
    fontFamily: Fonts.karlaRegular,
    fontSize: 13,
    color: Colors.darkGray,
    lineHeight: 19,
    marginBottom: 6,
  },
  price: {
    fontFamily: Fonts.karlaBold,
    fontSize: 14,
    color: Colors.primary,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 10,
    flexShrink: 0,
  },
});

export default MenuItemCard;
