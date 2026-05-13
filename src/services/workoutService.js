// REST API -kutsut treeneille, harjoituksille, sarjoille ja käyttäjille.
import api from './api';

// Hakee kirjautuneen käyttäjän treenit.
export const getWorkouts = async () => {
  const response = await api.get('/api/workouts');
  return response.data;
};

// Hakee yhden treenin ID:n avulla.
export const getWorkoutById = async (id) => {
  const response = await api.get(`/api/workouts/${id}`);
  return response.data;
};

// Luo uuden treenin.
export const createWorkout = async (workout) => {
  const response = await api.post('/api/workouts', workout);
  return response.data;
};

// Päivittää olemassa olevan treenin.
export const updateWorkout = async (id, workout) => {
  const response = await api.put(`/api/workouts/${id}`, workout);
  return response.data;
};

// Poistaa treenin ID:llä.
export const deleteWorkout = async (id) => {
  await api.delete(`/api/workouts/${id}`);
};

// Hakee treenin kaikki harjoitukset.
export const getExercisesByWorkout = async (workoutId) => {
  const response = await api.get(`/api/exercises/workout/${workoutId}`);
  return response.data;
};

// Lisää uuden harjoituksen treeniin.
export const addExercise = async (name, workoutId) => {
  const response = await api.post('/api/exercises', {
    name,
    workout: { id: workoutId }
  });
  return response.data;
};

// Päivittää harjoituksen nimen.
export const updateExercise = async (id, name) => {
  const response = await api.put(`/api/exercises/${id}`, { name });
  return response.data;
};

// Poistaa harjoituksen.
export const deleteExercise = async (id) => {
  await api.delete(`/api/exercises/${id}`);
};

// Laittaa sarjan tehty-tilan (true <-> false).
export const completeSet = async (setId) => {
  const response = await api.patch(`/api/exercisesets/${setId}/complete`);
  return response.data;
};

// Päivittää sarjan paino, toistot ja tila.
export const updateSet = async (setId, set) => {
  const response = await api.put(`/api/exercisesets/${setId}`, set);
  return response.data;
};

// Poistaa yksittäisen sarjan.
export const deleteSet = async (setId) => {
  await api.delete(`/api/exercisesets/${setId}`);
};

// Hakee kaikki käyttäjät (ADMIN).
export const getUsers = async () => {
  const response = await api.get('/api/users');
  return response.data;
};

// Hakee tietyn käyttäjän treenit (COACH/ADMIN).
export const getWorkoutsByUser = async (userId) => {
  const response = await api.get(`/api/workouts/user/${userId}`);
  return response.data;
};

