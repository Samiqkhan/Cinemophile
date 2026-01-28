import React, { useState } from 'react';
import {
  View,
  TextInput,
  FlatList,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  StatusBar
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import type { SearchScreenProps } from '../navigation/types';

// Reusing your brand colors for consistency
const COLORS = {
  primaryBlue: '#0d47a1',
  lightGrey: '#E0E0E0',
  darkBlue: '#001f4a',
  text: '#FFFFFF',
  placeholder: '#B0B0B0',
  inputBackground: 'rgba(255, 255, 255, 0.15)',
  cardBackground: 'rgba(255, 255, 255, 0.05)',
};

// Define the shape of a movie item
interface Movie {
  id: string;
  title: string;
  year: string;
}

const MOCK_DATA: Movie[] = [
  { id: '1', title: 'The Matrix', year: '1999' },
  { id: '2', title: 'Inception', year: '2010' },
  { id: '3', title: 'Interstellar', year: '2014' },
  { id: '4', title: 'The Godfather', year: '1972' },
  { id: '5', title: 'Pulp Fiction', year: '1994' },
  { id: '6', title: 'The Dark Knight', year: '2008' },
  { id: '7', title: 'Fight Club', year: '1999' },
  { id: '8', title: 'Forrest Gump', year: '1994' },
];

export default function SearchScreen({ navigation }: SearchScreenProps) {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filteredData, setFilteredData] = useState<Movie[]>(MOCK_DATA);

  const handleSearch = (text: string) => {
    setSearchQuery(text);
    if (text) {
      const newData = MOCK_DATA.filter(item => {
        const itemData = item.title ? item.title.toUpperCase() : ''.toUpperCase();
        const textData = text.toUpperCase();
        return itemData.indexOf(textData) > -1;
      });
      setFilteredData(newData);
    } else {
      setFilteredData(MOCK_DATA);
    }
  };

  // Render a single movie item
  const renderItem = ({ item }: { item: Movie }) => (
    <TouchableOpacity
      style={styles.item}
      onPress={() => console.log('Selected:', item.title)}
    >
      <View>
        <Text style={styles.itemText}>{item.title}</Text>
        <Text style={styles.itemSubText}>{item.year}</Text>
      </View>
      <Text style={styles.arrow}>›</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <LinearGradient
        colors={[COLORS.darkBlue, COLORS.primaryBlue]}
        style={styles.container}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Search Movies</Text>
          <Text style={styles.subtitle}>Find your favorites</Text>
        </View>

        <TextInput
          style={styles.searchBar}
          placeholder="Type a movie title..."
          placeholderTextColor={COLORS.placeholder}
          value={searchQuery}
          onChangeText={handleSearch}
          autoCapitalize="none"
        />

        <FlatList
          data={filteredData}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.listContainer}
          ListEmptyComponent={
             <Text style={styles.emptyText}>No movies found matching "{searchQuery}"</Text>
          }
        />
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.darkBlue,
  },
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    marginBottom: 24,
    marginTop: 10,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.lightGrey,
    marginTop: 4,
  },
  searchBar: {
    height: 50,
    backgroundColor: COLORS.inputBackground,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    marginBottom: 20,
    fontSize: 16,
    color: COLORS.text,
  },
  listContainer: {
    paddingBottom: 20,
  },
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.cardBackground,
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  itemText: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.text,
  },
  itemSubText: {
    fontSize: 14,
    color: COLORS.placeholder,
    marginTop: 4,
  },
  arrow: {
    fontSize: 24,
    color: COLORS.placeholder,
  },
  emptyText: {
    textAlign: 'center',
    color: COLORS.placeholder,
    marginTop: 50,
    fontSize: 16,
    fontStyle: 'italic',
  }
});