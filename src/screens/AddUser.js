import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { addUserTop, updateUser } from '../store';

export default function AddUser({ route, navigation }) {
  const dispatch = useDispatch();
  const editUserId = route.params?.editUserId;
  const editUser = useSelector(s => s.users.list.find(u => u.id === editUserId));

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [street, setStreet] = useState('');
  const [suite, setSuite] = useState('');
  const [city, setCity] = useState('');
  const [zipcode, setZipcode] = useState('');
  const [phone, setPhone] = useState('');
  const [website, setWebsite] = useState('');


  useEffect(() => {
    if (editUser) {
      setName(editUser.name);
      setEmail(editUser.email);
      setStreet(editUser.address?.street || '');
      setSuite(editUser.address?.suite || '');
      setCity(editUser.address?.city || '');
      setZipcode(editUser.address?.zipcode || '');
      setPhone(editUser.phone || '');
      setWebsite(editUser.website || '');
    }
  }, [editUser]);

  const handleSubmit = () => {
    if (!name || !email || !street || !city || !zipcode || !phone) {
        Alert.alert('Validation', 'Name, Email, Address (Street, City, Zipcode), and Phone are required.');
        return;
    }


    if (editUser) {
      dispatch(updateUser({ ...editUser, name, email }));
    } else {
      const newUser = {
        id: Date.now(),
        name,
        email,
        address: {
            street,
            suite,
            city,
            zipcode
        },
        phone,
        website,
        company: { name: 'Local User' }
    };
    dispatch(addUserTop(newUser));
    }

    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Name</Text>
      <TextInput value={name} onChangeText={setName} style={styles.input} />

      <Text style={styles.label}>Email</Text>
      <TextInput value={email} onChangeText={setEmail} style={styles.input} keyboardType="email-address" />

      <Text style={styles.label}>Street</Text>
      <TextInput value={street} onChangeText={setStreet} style={styles.input} />

      <Text style={styles.label}>Suite</Text>
      <TextInput value={suite} onChangeText={setSuite} style={styles.input} />

      <Text style={styles.label}>City</Text>
      <TextInput value={city} onChangeText={setCity} style={styles.input} />

      <Text style={styles.label}>Zipcode</Text>
      <TextInput value={zipcode} onChangeText={setZipcode} style={styles.input} keyboardType="numeric" />

      <Text style={styles.label}>Phone</Text>
      <TextInput value={phone} onChangeText={setPhone} style={styles.input} keyboardType="phone-pad" />

      <Text style={styles.label}>Website (optional)</Text>
      <TextInput value={website} onChangeText={setWebsite} style={styles.input} keyboardType="url" />

      <TouchableOpacity style={styles.btn} onPress={handleSubmit}>
        <Text style={{ color: 'white' }}>{editUser ? 'Update User' : 'Add User'}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  label: { marginTop: 12, fontWeight: '600' },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 6, paddingHorizontal: 10, marginTop: 6, height: 40 },
  btn: { marginTop: 20, padding: 12, backgroundColor: '#001f4d', borderRadius: 8, alignItems: 'center' }
});
