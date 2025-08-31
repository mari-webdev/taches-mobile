import React, { useState } from 'react';
import { View, FlatList, Button, TextInput, StyleSheet, Text } from 'react-native';
import { useTasks, Task } from '../contexts/TasksContext';
import TaskItem from '../components/TaskItem';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';

type HomeScreenProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

const HomeScreen: React.FC = () => {
  const { tasks, updateTask, deleteTask } = useTasks();
  const navigation = useNavigation<HomeScreenProp>();

  const [filterDate, setFilterDate] = useState('');
  const [search, setSearch] = useState('');

  // Filtre par titre et date
  const filteredTasks = tasks.filter(
    (t) =>
      t.title.toLowerCase().includes(search.toLowerCase()) &&
      (filterDate ? t.date.includes(filterDate) : true)
  );

  const handleEdit = (updatedTask: Task) => {
    updateTask(updatedTask);
  };

  return (
    <View style={styles.container}>
      <Button title="Ajouter une tâche" onPress={() => navigation.navigate('AddTask')} />

      <TextInput
        placeholder="Recherche par titre"
        value={search}
        onChangeText={setSearch}
        style={styles.input}
      />

      <TextInput
        placeholder="Filtrer par date (YYYY-MM-DD)"
        value={filterDate}
        onChangeText={setFilterDate}
        style={styles.input}
      />

      <FlatList
        data={filteredTasks}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TaskItem task={item} onEdit={handleEdit} onDelete={deleteTask} />
        )}
        ListEmptyComponent={<Text style={{ marginTop: 20 }}>Aucune tâche trouvée</Text>}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 8, marginVertical: 8, borderRadius: 4 },
});

export default HomeScreen;
