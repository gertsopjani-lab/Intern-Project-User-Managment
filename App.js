import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Provider } from 'react-redux';
import { store } from './src/store';

import UserList from './src/screens/UserList';
import UserDetails from './src/screens/UserDetails';
import AddUser from './src/screens/AddUser';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Users">
          <Stack.Screen name="Users" component={UserList} />
          <Stack.Screen name="UserDetails" component={UserDetails} options={{ title: 'User Details' }} />
          <Stack.Screen name="AddUser" component={AddUser} options={{ title: 'Add User' }} />
        </Stack.Navigator>
      </NavigationContainer>
    </Provider>
  );
}
