# Little Lemon – React Native Capstone Project

A fully functional React Native ordering app for the Little Lemon Mediterranean restaurant, built with Expo.

## Screens

| Screen | Description |
|--------|-------------|
| **Onboarding** | Greets new users, collects name & email. Next button only enabled when both fields are valid. |
| **Home** | Hero banner, live search bar, selectable menu category filters (Starters, Mains, Desserts, Drinks), and a scrollable food menu list. |
| **Profile** | Pre-populated with onboarding data. Edit personal info, toggle email notifications, change/remove avatar photo, save or discard changes, and log out. |

## Features Checklist

- ✅ Onboarding screen shown on first launch
- ✅ Next button disabled until name + valid email are entered
- ✅ Home screen: header, hero, menu breakdown, food list
- ✅ Hero section has restaurant description and search bar
- ✅ Menu breakdown has selectable category filters
- ✅ Food menu list shows name, description, price, and image
- ✅ Profile screen pre-populated with onboarding data
- ✅ Profile changes saved to AsyncStorage (persisted across restarts)
- ✅ Log out clears all data and returns to Onboarding
- ✅ Stack navigation with Back button on Profile screen
- ✅ Avatar initials generated from name; supports picking a real photo

## Tech Stack

- **React Native** + **Expo** (~50)
- **React Navigation** (Native Stack)
- **AsyncStorage** for data persistence
- **expo-image-picker** for avatar photo selection
- **Markazi Text** + **Karla** fonts (matching Little Lemon brand)

## Project Structure

```
LittleLemon/
├── App.js                        # Root – navigation + font loading
├── app.json                      # Expo config
├── package.json
├── babel.config.js
└── src/
    ├── components/
    │   ├── Header.js             # Logo, back button, avatar
    │   ├── HeroBanner.js         # Green hero section
    │   └── MenuItemCard.js       # Food item row
    ├── constants/
    │   ├── theme.js              # Colors & font names
    │   └── menuData.js           # Menu items + categories
    └── screens/
        ├── Onboarding.js
        ├── Home.js
        └── Profile.js
```

## Setup & Run

### Prerequisites
- Node.js 18+
- Expo CLI: `npm install -g expo-cli`
- Expo Go app on your phone, OR an iOS/Android simulator

### Steps

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npx expo start

# 3. Scan the QR code with Expo Go (Android) or the Camera app (iOS)
```
