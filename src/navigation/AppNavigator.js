// Sovelluksen navigointi: tab-palkki + stack-navigaattorit. Tabit näkyvät käyttäjän roolin mukaan.
import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import Login from '../components/Login';
import Register from '../components/Register';
import WorkoutList from '../components/WorkoutList';
import WorkoutDetail from '../components/WorkoutDetail';
import AddWorkout from '../components/AddWorkout';
import EditWorkout from '../components/EditWorkout';
import Profile from '../components/Profile';
import AddExercise from '../components/AddExercise';
import EditExercise from '../components/EditExercise';
import EditSet from '../components/EditSet';
import History from '../components/History';
import CoachView from '../components/CoachView';
import CoachWorkouts from '../components/CoachWorkouts';
import AdminView from '../components/AdminView';
import { getUser } from '../services/authService';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Omat treenit + niiden alasivut (harjoitukset, sarjat, lisäys/muokkaus).
const WorkoutStack = () => (
  <Stack.Navigator>
    <Stack.Screen name="WorkoutList" component={WorkoutList} options={{ title: 'Treenit' }} />
    <Stack.Screen name="WorkoutDetail" component={WorkoutDetail} options={{ title: 'Treeni' }} />
    <Stack.Screen name="AddWorkout" component={AddWorkout} options={{ title: 'Uusi treeni' }} />
    <Stack.Screen name="EditWorkout" component={EditWorkout} options={{ title: 'Muokkaa treeniä' }} />
    <Stack.Screen name="AddExercise" component={AddExercise} options={{ title: 'Lisää harjoitus' }} />
    <Stack.Screen name="EditExercise" component={EditExercise} options={{ title: 'Muokkaa harjoitusta' }} />
    <Stack.Screen name="EditSet" component={EditSet} options={{ title: 'Muokkaa sarjaa' }} />
  </Stack.Navigator>
);

// Valmentajan näkymä: käyttäjän ID:n haku ja sen treenit.
const CoachStack = () => (
  <Stack.Navigator>
    <Stack.Screen name="CoachView" component={CoachView} options={{ title: 'Hae käyttäjän treenit' }} />
    <Stack.Screen name="CoachWorkouts" component={CoachWorkouts} options={{ title: 'Treenit' }} />
    <Stack.Screen name="WorkoutDetail" component={WorkoutDetail} options={{ title: 'Treeni' }} />
  </Stack.Navigator>
);

// Historianäkymä tilastoineen.
const HistoryStack = () => (
  <Stack.Navigator>
    <Stack.Screen name="History" component={History} options={{ title: 'Historia' }} />
    <Stack.Screen name="WorkoutDetail" component={WorkoutDetail} options={{ title: 'Treeni' }} />
  </Stack.Navigator>
);

// Admin: käyttäjälista ja kaikkien treenit.
const AdminStack = () => (
  <Stack.Navigator>
    <Stack.Screen name="AdminView" component={AdminView} options={{ title: 'Käyttäjät' }} />
    <Stack.Screen name="CoachWorkouts" component={CoachWorkouts} options={{ title: 'Treenit' }} />
    <Stack.Screen name="WorkoutDetail" component={WorkoutDetail} options={{ title: 'Treeni' }} />
  </Stack.Navigator>
);

// Bottom tab -palkki. Tabit näytetään käyttäjän roolin mukaan (USER/COACH/ADMIN).
const AppTabs = () => {
  const [role, setRole] = useState(null);

  // Haetaan rooli JWT-tokenista.
  useEffect(() => {
    getUser().then((u) => setRole(u?.role));
  }, []);

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        // Mäppää jokaiselle tabille oma Ionicons-ikoni reitin nimen perusteella.
        tabBarIcon: ({ color, size }) => {
          const icons = {
            Treenit: 'barbell-outline',
            Historia: 'stats-chart-outline',
            Valmentaja: 'people-outline',
            Admin: 'settings-outline',
            Profiili: 'person-outline',
          };
          return <Ionicons name={icons[route.name]} size={size} color={color} />;
        },
        // Aktiivisen tabin väri sininen, muiden harmaa.
        tabBarActiveTintColor: '#2563eb',
        tabBarInactiveTintColor: '#888',
      })}
    >
      <Tab.Screen name="Treenit" component={WorkoutStack} />
      <Tab.Screen name="Historia" component={HistoryStack} />
      {role === 'ROLE_COACH' && (
        <Tab.Screen name="Valmentaja" component={CoachStack} />
      )}
      {role === 'ROLE_ADMIN' && (
        <Tab.Screen name="Admin" component={AdminStack} />
      )}
      <Tab.Screen name="Profiili" component={Profile} />
    </Tab.Navigator>
  );
};

// Juurinavigaattori: Login/Register ennen kirjautumista, sen jälkeen App-tabit.
const AppNavigator = () => (
  <NavigationContainer>
    <Stack.Navigator initialRouteName="Login">
      <Stack.Screen name="Login" component={Login} options={{ headerShown: false }} />
      <Stack.Screen name="Register" component={Register} options={{ title: 'Rekisteröidy' }} />
      <Stack.Screen name="App" component={AppTabs} options={{ headerShown: false }} />
    </Stack.Navigator>
  </NavigationContainer>
);
export default AppNavigator;
