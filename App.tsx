import React from 'react';
import { StyleSheet, View } from 'react-native';
import { TasksProvider } from './src/contexts/TasksContext';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './src/screens/HomeScreen';
import AddTaskScreen from './src/screens/AddTaskScreen';

export type RootStackParamList = {
  Home: undefined;
  AddTask: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <TasksProvider>
      <NavigationContainer>
        <View style={styles.container}>
          <Stack.Navigator>
            <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Mes Tâches' }} />
            <Stack.Screen name="AddTask" component={AddTaskScreen} options={{ title: 'Ajouter une Tâche' }} />
          </Stack.Navigator>
        </View>
      </NavigationContainer>
    </TasksProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});
