import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, TextInput, StyleSheet, ActivityIndicator } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUsers } from '../store';

export default function UserList({ navigation }) {
  const dispatch = useDispatch();
  const { list, status, error } = useSelector(state => state.users);
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (status === 'idle') dispatch(fetchUsers());
  }, []);

  const onPressUser = (user) => {
    navigation.navigate('UserDetails', { userId: user.id });
  };

  const filtered = list.filter(u => {
    const q = query.toLowerCase();
    return u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q);
  });

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <TextInput
          placeholder="Search by name or email"
          value={query}
          onChangeText={setQuery}
          style={styles.search}
        />
        <TouchableOpacity style={styles.addBtn} onPress={() => navigation.navigate('AddUser')}>
          <Text style={{ color: 'white' }}>+ Add</Text>
        </TouchableOpacity>
      </View>

      {status === 'loading' && <ActivityIndicator size="large" />}
      {status === 'failed' && <Text style={{ color: 'red' }}>{error}</Text>}

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.row} onPress={() => onPressUser(item)}>
            <View>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.email}>{item.email}</Text>
              <Text style={styles.company}>{item.company?.name}</Text>
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={() => <Text style={{ padding: 16 }}>No users found.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  row: { padding: 12, borderBottomWidth: 1, borderColor: '#eee' },
  name: { fontSize: 16, fontWeight: '600' },
  email: { color: '#555' },
  company: { color: '#777', fontStyle: 'italic' },
  search: { flex: 1, borderWidth: 1, borderColor: '#ddd', borderRadius: 8, paddingHorizontal: 10, marginRight: 8, height: 40 },
  headerRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  addBtn: { backgroundColor: '#001f4d', paddingHorizontal: 12, paddingVertical: 10, borderRadius: 8 }
});
