import React from 'react';
import { View, FlatList, Text, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useBookmarks } from '../context/BookmarksContext';
import ArticleCard from '../components/ArticleCard';

const BookmarksScreen = ({ navigation }) => {
  const { bookmarkedArticles, removeBookmark } = useBookmarks();

  const handleArticlePress = (article) => {
    navigation.navigate('Article', { article });
  };

  const handleRemoveBookmark = (articleId) => {
    removeBookmark(articleId);
  };

  const renderArticleCard = ({ item }) => (
    <View style={styles.cardContainer}>
      <View style={styles.cardWrapper}>
        <ArticleCard article={item} onPress={() => handleArticlePress(item)} />
      </View>
      <TouchableOpacity
        style={styles.removeButton}
        onPress={() => handleRemoveBookmark(item.id)}
        activeOpacity={0.7}
      >
        <Ionicons name="close-circle" size={24} color="#EF4444" />
      </TouchableOpacity>
    </View>
  );

  if (bookmarkedArticles.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Ionicons name="bookmark-outline" size={64} color="#D1D5DB" />
        <Text style={styles.emptyTitle}>No bookmarks yet</Text>
        <Text style={styles.emptySubtitle}>
          Save articles to read them later
        </Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Saved Articles</Text>
        <Text style={styles.headerSubtitle}>
          {bookmarkedArticles.length} {bookmarkedArticles.length === 1 ? 'article' : 'articles'}
        </Text>
      </View>
      <FlatList
        data={bookmarkedArticles}
        keyExtractor={(item) => item.id}
        renderItem={renderArticleCard}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    paddingTop: 40,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#6B7280',
  },
  listContent: {
    paddingTop: 16,
    paddingBottom: 20,
  },
  cardContainer: {
    position: 'relative',
  },
  cardWrapper: {
    flex: 1,
  },
  removeButton: {
    position: 'absolute',
    top: 8,
    right: 28,
    padding: 8,
    zIndex: 10,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#374151',
    marginTop: 20,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#9CA3AF',
    textAlign: 'center',
  },
});

export default BookmarksScreen;

