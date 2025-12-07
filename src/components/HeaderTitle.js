import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import AppLogo from './AppLogo';
import UserAvatar from './UserAvatar';

const HeaderTitle = ({ greeting, user }) => {
  return (
    <View style={styles.container}>
      {/* Top row with logo and avatar */}
      <View style={styles.topRow}>
        <AppLogo size="small" showTagline={false} />
        <UserAvatar user={user} size={36} showBorder={true} />
      </View>
      
      {/* Greeting */}
      <Text style={styles.greeting}>{greeting}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 16,
    backgroundColor: '#F9FAFB',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  greeting: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#111827',
    letterSpacing: 0.3,
  },
});

export default HeaderTitle;

