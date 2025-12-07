import React, { useState, useEffect } from 'react';
import { View, FlatList, StyleSheet, RefreshControl, Text, ActivityIndicator, SafeAreaView } from 'react-native';
import { fetchFinanceNews } from '../services/newsApi';
import { useAuth } from '../context/AuthContext';
import HeaderTitle from '../components/HeaderTitle';
import TagFilterBar from '../components/TagFilterBar';
import ArticleCard from '../components/ArticleCard';

const TAGS = ['All', 'Markets', 'Policy', 'Startups', 'Global', 'Tech'];

const HomeScreen = ({ navigation }) => {
  const [articles, setArticles] = useState([]);
  const [filteredArticles, setFilteredArticles] = useState([]);
  const [selectedTag, setSelectedTag] = useState('All');
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user } = useAuth();

  // Fetch articles from API
  const loadArticles = async () => {
    try {
      setLoading(true);
      const newsData = await fetchFinanceNews();
      setArticles(newsData);
      setError(null);
    } catch (err) {
      console.error('Error fetching articles:', err);
      setError('Failed to load articles. Please try again.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadArticles();
  }, []);

  // Filter articles based on selected tag
  useEffect(() => {
    if (selectedTag === 'All') {
      setFilteredArticles(articles);
    } else {
      setFilteredArticles(
        articles.filter((article) => article.tag === selectedTag)
      );
    }
  }, [selectedTag, articles]);

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadArticles();
  };

  const handleArticlePress = (article) => {
    navigation.navigate('Article', { article });
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    const name = user?.displayName || 'there';
    if (hour < 12) return `Good morning, ${name} 👋`;
    if (hour < 18) return `Good afternoon, ${name} 👋`;
    return `Good evening, ${name} 👋`;
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#2563EB" />
        <Text style={styles.loadingText}>Loading articles...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>{error}</Text>
        <Text style={styles.errorSubtext}>
          Please check your internet connection and try again.
        </Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={filteredArticles}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ArticleCard article={item} onPress={() => handleArticlePress(item)} />
        )}
        ListHeaderComponent={
          <View style={styles.headerContainer}>
            <HeaderTitle greeting={getGreeting()} user={user} />
            <TagFilterBar
              tags={TAGS}
              selectedTag={selectedTag}
              onSelectTag={setSelectedTag}
            />
          </View>
        }
        stickyHeaderIndices={[0]}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No articles found</Text>
            <Text style={styles.emptySubtext}>
              {selectedTag === 'All'
                ? 'Pull down to refresh and load articles'
                : `No articles with "${selectedTag}" tag`}
            </Text>
          </View>
        }
        contentContainerStyle={
          filteredArticles.length === 0 ? styles.emptyList : styles.listContent
        }
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor="#2563EB"
            colors={['#2563EB']}
          />
        }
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
  headerContainer: {
    backgroundColor: '#F9FAFB',
  },
  listContent: {
    paddingBottom: 20,
  },
  emptyList: {
    flexGrow: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingTop: 100,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#9CA3AF',
    textAlign: 'center',
    lineHeight: 20,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    paddingHorizontal: 40,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#6B7280',
  },
  errorText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#DC2626',
    textAlign: 'center',
    marginBottom: 8,
  },
  errorSubtext: {
    fontSize: 14,
    color: '#9CA3AF',
    textAlign: 'center',
    lineHeight: 20,
  },
});

export default HomeScreen;

