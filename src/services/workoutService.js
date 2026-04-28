import api from './api';

export const getWorkouts = async () => {
  const response = await api.get('/api/workouts');
  return response.data;
};

export const getWorkoutById = async (id) => {
  const response = await api.get(`/api/workouts/${id}`);
  return response.data;
};

export const createWorkout = async (workout) => {
  const response = await api.post('/api/workouts', workout);
  return response.data;
};

export const updateWorkout = async (id, workout) => {
  const response = await api.put(`/api/workouts/${id}`, workout);
  return response.data;
};

export const deleteWorkout = async (id) => {
  await api.delete(`/api/workouts/${id}`);
};

export const getExercisesByWorkout = async (workoutId) => {
  const response = await api.get(`/api/exercises/workout/${workoutId}`);
  return response.data;
};

export const addExercise = async (name, workoutId) => {
  const response = await api.post('/api/exercises', {
    name,
    workout: { id: workoutId }
  });
  return response.data;
};

export const updateExercise = async (id, name) => {
  const response = await api.put(`/api/exercises/${id}`, { name });
  return response.data;
};

export const deleteExercise = async (id) => {
  await api.delete(`/api/exercises/${id}`);
};

export const completeSet = async (setId) => {
  const response = await api.patch(`/api/exercisesets/${setId}/complete`);
  return response.data;
};

export const updateSet = async (setId, set) => {
  const response = await api.put(`/api/exercisesets/${setId}`, set);
  return response.data;
};

export const deleteSet = async (setId) => {
  await api.delete(`/api/exercisesets/${setId}`);
};

export const getUsers = async () => {
  const response = await api.get('/api/users');
  return response.data;
};

export const getWorkoutsByUser = async (userId) => {
  const response = await api.get(`/api/workouts/user/${userId}`);
  return response.data;
};

