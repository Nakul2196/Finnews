import React, { createContext, useState, useEffect, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const BookmarksContext = createContext();

const BOOKMARKS_KEY = '@finnews_bookmarks';

export const BookmarksProvider = ({ children }) => {
  const [bookmarkedArticles, setBookmarkedArticles] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load bookmarks from AsyncStorage on mount
  useEffect(() => {
    loadBookmarks();
  }, []);

  // Save bookmarks to AsyncStorage whenever they change
  useEffect(() => {
    if (!isLoading) {
      saveBookmarks();
    }
  }, [bookmarkedArticles]);

  const loadBookmarks = async () => {
    try {
      const stored = await AsyncStorage.getItem(BOOKMARKS_KEY);
      if (stored) {
        setBookmarkedArticles(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Error loading bookmarks:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const saveBookmarks = async () => {
    try {
      await AsyncStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarkedArticles));
    } catch (error) {
      console.error('Error saving bookmarks:', error);
    }
  };

  const toggleBookmark = (article) => {
    setBookmarkedArticles((prev) => {
      const isBookmarked = prev.some((item) => item.id === article.id);
      
      if (isBookmarked) {
        // Remove bookmark
        return prev.filter((item) => item.id !== article.id);
      } else {
        // Add bookmark
        return [...prev, article];
      }
    });
  };

  const isBookmarked = (articleId) => {
    return bookmarkedArticles.some((item) => item.id === articleId);
  };

  const removeBookmark = (articleId) => {
    setBookmarkedArticles((prev) => prev.filter((item) => item.id !== articleId));
  };

  return (
    <BookmarksContext.Provider
      value={{
        bookmarkedArticles,
        toggleBookmark,
        isBookmarked,
        removeBookmark,
      }}
    >
      {children}
    </BookmarksContext.Provider>
  );
};

// Custom hook to use bookmarks context
export const useBookmarks = () => {
  const context = useContext(BookmarksContext);
  if (!context) {
    throw new Error('useBookmarks must be used within BookmarksProvider');
  }
  return context;
};

