import React, { useState } from 'react';
import { View, Text, Button, StyleSheet, TextInput } from 'react-native';
import { Task } from '../contexts/TasksContext';

interface TaskItemProps {
  task: Task;
  onEdit: (updatedTask: Task) => void;
  onDelete: (id: number) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, onEdit, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(task.title);

  const handleSave = () => {
    if (!title.trim()) return; // empêche un titre vide
    onEdit({ ...task, title });
    setIsEditing(false);
  };

  return (
    <View style={styles.container}>
      {isEditing ? (
        <>
          <TextInput value={title} onChangeText={setTitle} style={styles.input} />
          <View style={styles.buttons}>
            <Button title="Valider" onPress={handleSave} />
            <Button title="Annuler" color="gray" onPress={() => setIsEditing(false)} />
          </View>
        </>
      ) : (
        <>
          <Text style={styles.title}>{task.title}</Text>
          {task.description ? <Text style={styles.desc}>{task.description}</Text> : null}
          <Text style={styles.date}>{task.date.split('T')[0]}</Text>
          <View style={styles.buttons}>
            <Button title="Modifier" onPress={() => setIsEditing(true)} />
            <Button title="Supprimer" color="red" onPress={() => onDelete(task.id)} />
          </View>
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { padding: 12, borderBottomWidth: 1, borderColor: '#ccc', marginBottom: 8 },
  title: { fontWeight: 'bold', fontSize: 16 },
  desc: { marginTop: 4, fontSize: 14 },
  date: { marginTop: 4, fontSize: 12, color: '#555' },
  buttons: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 8, marginBottom: 4, borderRadius: 4 },
});

export default TaskItem;
