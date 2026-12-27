import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import CafeCard from '../components/CafeCard';
import { Cafe } from '../types';
import { colors, radius, space } from './theme';
import { FavoritesProvider } from '../context/FavoritesContext';
import HomeScreen from '../screens/HomeScreen';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from '../navigation/AppNavigator';

export default function App() {
  return(
    <FavoritesProvider>
      <NavigationContainer>
      <AppNavigator />
      </NavigationContainer>
    </FavoritesProvider>
  );
}

const styles = StyleSheet.create({
  container: { padding: space.lg, paddingTop: 64 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: space.lg,
  },
  title: { fontSize: 28, fontWeight: '700', color: colors.ink },
  pill: {
    paddingHorizontal: space.md,
    paddingVertical: space.md,
    borderRadius: radius.pill,
    backgroundColor: colors.card,
  },
  pillText: {color: colors.accent, fontWeight: '600'},
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: space.md}, 
});
