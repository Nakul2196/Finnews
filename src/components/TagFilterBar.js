import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';

const TagFilterBar = ({ tags, selectedTag, onSelectTag }) => {
  return (
    <View style={styles.container}>
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {tags.map((tag) => {
          const isSelected = selectedTag === tag;
          return (
            <TouchableOpacity
              key={tag}
              style={[styles.tagButton, isSelected && styles.tagButtonActive]}
              onPress={() => onSelectTag(tag)}
              activeOpacity={0.7}
            >
              <Text style={[styles.tagText, isSelected && styles.tagTextActive]}>
                {tag}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F9FAFB',
    paddingVertical: 12,
    paddingTop: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  scrollContent: {
    paddingHorizontal: 20,
  },
  tagButton: {
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    marginRight: 10,
  },
  tagButtonActive: {
    backgroundColor: '#2563EB',
  },
  tagText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
  },
  tagTextActive: {
    color: '#fff',
  },
});

export default TagFilterBar;

