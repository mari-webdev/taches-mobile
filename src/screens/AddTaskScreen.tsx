import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { useTasks } from '../contexts/TasksContext';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';

type AddTaskScreenProp = NativeStackNavigationProp<RootStackParamList, 'AddTask'>;

const AddTaskScreen: React.FC = () => {
  const { addTask } = useTasks();
  const navigation = useNavigation<AddTaskScreenProp>();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');

  const handleAdd = () => {
    if (!title.trim()) {
      Alert.alert('Erreur', 'Le titre est obligatoire.');
      return;
    }

    // Si pas de date saisie, on prend la date actuelle au format ISO
    const taskDate = date.trim() ? date : new Date().toISOString().split('T')[0];

    addTask({
      id: Date.now(),
      title: title.trim(),
      description: description.trim(),
      date: taskDate,
    });

    // Réinitialiser les champs
    setTitle('');
    setDescription('');
    setDate('');

    // Retour à l'écran Home
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Titre"
        value={title}
        onChangeText={setTitle}
        style={styles.input}
      />
      <TextInput
        placeholder="Description"
        value={description}
        onChangeText={setDescription}
        style={styles.input}
      />
      <TextInput
        placeholder="Date (YYYY-MM-DD) - facultatif"
        value={date}
        onChangeText={setDate}
        style={styles.input}
      />
      <Button title="Ajouter la tâche" onPress={handleAdd} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 8, marginVertical: 8, borderRadius: 4 },
});

export default AddTaskScreen;
