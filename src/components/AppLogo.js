import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const AppLogo = ({ size = 'medium', showTagline = true }) => {
  const sizes = {
    small: { container: 80, icon: 20, title: 16, tagline: 8 },
    medium: { container: 120, icon: 28, title: 24, tagline: 10 },
    large: { container: 160, icon: 36, title: 32, tagline: 12 },
  };

  const s = sizes[size];

  return (
    <View style={styles.container}>
      {/* Icon with chart */}
      <View style={[styles.iconContainer, { width: s.container, height: s.container * 0.6 }]}>
        <View style={[styles.bubble, { width: s.icon * 2.5, height: s.icon * 1.8 }]}>
          <Ionicons name="trending-up" size={s.icon} color="#0057B8" />
        </View>
        
        {/* Logo text */}
        <View style={styles.textContainer}>
          <Text style={[styles.logoText, { fontSize: s.title }]}>
            <Text style={styles.finText}>FIN</Text>
            <Text style={styles.newsText}>NEWS</Text>
          </Text>
          {showTagline && (
            <Text style={[styles.tagline, { fontSize: s.tagline }]}>LATEST UPDATES</Text>
          )}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  bubble: {
    backgroundColor: '#E6F0FF',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  textContainer: {
    justifyContent: 'center',
  },
  logoText: {
    fontWeight: 'bold',
    letterSpacing: -0.5,
  },
  finText: {
    color: '#0057B8',
  },
  newsText: {
    color: '#333333',
  },
  tagline: {
    color: '#666666',
    letterSpacing: 1,
    marginTop: 2,
  },
});

export default AppLogo;

