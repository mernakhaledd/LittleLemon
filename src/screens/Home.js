import React, { useState, useEffect, useMemo } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StatusBar } from 'expo-status-bar';
import { useFocusEffect } from '@react-navigation/native';
import Header from '../components/Header';
import HeroBanner from '../components/HeroBanner';
import MenuItemCard from '../components/MenuItemCard';
import { Colors, Fonts } from '../constants/theme';
import { menuData, categories } from '../constants/menuData';

const Home = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [avatarUri, setAvatarUri] = useState('');

  useFocusEffect(
    React.useCallback(() => {
      loadUserData();
    }, [])
  );

  const loadUserData = async () => {
    try {
      const fn = await AsyncStorage.getItem('firstName');
      const ln = await AsyncStorage.getItem('lastName');
      const av = await AsyncStorage.getItem('avatarUri');
      setFirstName(fn || '');
      setLastName(ln || '');
      setAvatarUri(av || '');
    } catch (e) {
      console.log(e);
    }
  };

  const avatarInitials = useMemo(() => {
    const f = firstName?.[0]?.toUpperCase() || '';
    const l = lastName?.[0]?.toUpperCase() || '';
    return f + l || '?';
  }, [firstName, lastName]);

  const filteredMenu = useMemo(() => {
    let items = menuData;
    if (activeCategory !== 'all') {
      items = items.filter((i) => i.category === activeCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      items = items.filter(
        (i) =>
          i.name.toLowerCase().includes(q) ||
          i.description.toLowerCase().includes(q)
      );
    }
    return items;
  }, [activeCategory, searchQuery]);

  const renderHeader = () => (
    <>
      <HeroBanner>
        {/* Search Bar inside hero */}
        <View style={styles.searchContainer}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search the menu..."
            placeholderTextColor={Colors.darkGray}
            value={searchQuery}
            onChangeText={setSearchQuery}
            clearButtonMode="while-editing"
          />
        </View>
      </HeroBanner>

      {/* ORDER FOR DELIVERY section */}
      <View style={styles.deliverySection}>
        <Text style={styles.deliveryTitle}>ORDER FOR DELIVERY!</Text>
        <View style={styles.categoriesRow}>
          <TouchableOpacity
            style={[styles.catBtn, activeCategory === 'all' && styles.catBtnActive]}
            onPress={() => setActiveCategory('all')}
            activeOpacity={0.8}
          >
            <Text style={[styles.catBtnText, activeCategory === 'all' && styles.catBtnTextActive]}>
              All
            </Text>
          </TouchableOpacity>
          {categories.map((cat) => (
            <TouchableOpacity
              key={cat}
              style={[styles.catBtn, activeCategory === cat && styles.catBtnActive]}
              onPress={() => setActiveCategory(cat)}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.catBtnText,
                  activeCategory === cat && styles.catBtnTextActive,
                ]}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </>
  );

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>No items found.</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <Header
        showAvatar
        onAvatarPress={() => navigation.navigate('Profile')}
        avatarInitials={avatarInitials}
        avatarUri={avatarUri}
      />
      <FlatList
        data={filteredMenu}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <MenuItemCard item={item} />}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={renderEmpty}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 24,
    paddingHorizontal: 14,
    paddingVertical: 8,
    marginTop: 16,
    gap: 8,
  },
  searchIcon: {
    fontSize: 16,
  },
  searchInput: {
    flex: 1,
    fontFamily: Fonts.karlaRegular,
    fontSize: 14,
    color: Colors.black,
  },
  deliverySection: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  deliveryTitle: {
    fontFamily: Fonts.karlaBold,
    fontSize: 16,
    color: Colors.black,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 12,
  },
  categoriesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  catBtn: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 16,
    backgroundColor: Colors.lightGray,
  },
  catBtnActive: {
    backgroundColor: Colors.primary,
  },
  catBtnText: {
    fontFamily: Fonts.karlaBold,
    fontSize: 14,
    color: Colors.primary,
  },
  catBtnTextActive: {
    color: Colors.white,
  },
  emptyContainer: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontFamily: Fonts.karlaRegular,
    fontSize: 15,
    color: Colors.midGray,
  },
  listContent: {
    paddingBottom: 24,
  },
});

export default Home;
