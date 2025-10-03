import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { deleteUser } from '../store';

export default function UserDetails({ route, navigation }) {
  const { userId } = route.params;
  const user = useSelector(state => state.users.list.find(u => u.id === userId));
  const dispatch = useDispatch();

  if (!user) return (
    <View style={styles.center}><Text>User not found</Text></View>
  );

  const handleDelete = () => {
    Alert.alert('Delete', `Delete ${user.name}?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => { dispatch(deleteUser(user.id)); navigation.goBack(); } }
    ]);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>{user.name}</Text>

      <View style={styles.section}>
        <Text style={styles.label}>Email</Text>
        <Text>{user.email}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Phone</Text>
        <Text>{user.phone}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Website</Text>
        <Text>{user.website || '-'}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Address</Text>
        <Text>{user.address?.street || ''}{user.address?.suite ? ', ' + user.address.suite : ''}</Text>
        <Text>{user.address?.city || ''} - {user.address?.zipcode || ''}</Text>
      </View>

      <View style={{ flexDirection: 'row', marginTop: 24 }}>
        <TouchableOpacity style={styles.editBtn} onPress={() => navigation.navigate('AddUser', { editUserId: user.id })}>
          <Text style={{ color: 'white' }}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.deleteBtn} onPress={handleDelete}>
          <Text style={{ color: 'white' }}>Delete</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 16 },
  section: { marginBottom: 12 },
  label: { fontWeight: '600', marginBottom: 4 },
  editBtn: { flex: 1, padding: 12, backgroundColor: '#001f4d', borderRadius: 8, alignItems: 'center' },
  deleteBtn: { flex: 1, padding: 12, backgroundColor: '#ce3131ff', borderRadius: 8, marginLeft: 12, alignItems: 'center' }
});
