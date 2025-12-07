import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Platform, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useBookmarks } from '../context/BookmarksContext';

const ArticleScreen = ({ route, navigation }) => {
  const { article } = route.params;
  const { toggleBookmark, isBookmarked } = useBookmarks();
  const bookmarked = isBookmarked(article.id);

  const handleBookmarkPress = () => {
    toggleBookmark(article);
  };

  // Set header right button
  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity onPress={handleBookmarkPress} style={styles.bookmarkButton}>
          <Ionicons
            name={bookmarked ? 'bookmark' : 'bookmark-outline'}
            size={24}
            color={bookmarked ? '#2563EB' : '#6B7280'}
          />
        </TouchableOpacity>
      ),
    });
  }, [navigation, bookmarked]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
        {/* Tag chip */}
        <View style={styles.tagChip}>
          <Text style={styles.tagText}>{article.tag.toUpperCase()}</Text>
        </View>

        {/* Title */}
        <Text style={styles.title}>{article.title}</Text>

        {/* Meta row */}
        <View style={styles.metaRow}>
          <Text style={styles.metaText}>{article.readTime}</Text>
          <View style={styles.dot} />
          <Text style={styles.metaText}>{article.publishedAtLabel}</Text>
        </View>

        {/* Divider */}
        <View style={styles.divider} />

        {/* Article content */}
        <Text style={styles.articleContent}>{article.content}</Text>
        
        {/* Source info */}
        <View style={styles.sourceContainer}>
          <Text style={styles.sourceText}>Source: {article.source}</Text>
          {article.author && <Text style={styles.authorText}>By {article.author}</Text>}
        </View>
      </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 40,
  },
  tagChip: {
    alignSelf: 'flex-start',
    backgroundColor: '#DBEAFE',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    marginBottom: 16,
  },
  tagText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#2563EB',
    letterSpacing: 0.5,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#111827',
    lineHeight: 34,
    marginBottom: 16,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  metaText: {
    fontSize: 13,
    color: '#9CA3AF',
  },
  dot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: '#D1D5DB',
    marginHorizontal: 10,
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginBottom: 24,
  },
  articleContent: {
    fontSize: 16,
    color: '#374151',
    lineHeight: 26,
  },
  bookmarkButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  sourceContainer: {
    marginTop: 32,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  sourceText: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 4,
  },
  authorText: {
    fontSize: 14,
    color: '#9CA3AF',
    fontStyle: 'italic',
  },
});

export default ArticleScreen;

