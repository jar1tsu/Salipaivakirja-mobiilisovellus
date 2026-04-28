# Salipäiväkirja

Mobiilisovellus salin treenien kirjaamiseen ja seurantaan. Toteutettu Haaga-Helian Mobiiliohjelmointi-kurssin lopputyönä.

## Ominaisuudet

- Käyttäjän rekisteröinti ja kirjautuminen (JWT-autentikointi)
- Kolme käyttäjäroolia: **käyttäjä**, **valmentaja**, **admin**
- Treenien, harjoitusten ja sarjojen lisäys, muokkaus ja poisto (CRUD)
- Sarjan merkitseminen tehdyksi / merkinnän kumoaminen
- Historianäkymä tilastoineen (treenien määrä, kokonaisaika, keskimääräinen kesto)
- Valmentaja näkee tietyn käyttäjän treenit ID:llä
- Admin näkee kaikkien käyttäjien tiedot
- Treenin tallennus puhelimen kalenteriin (laiteominaisuus)

## Käytetyt teknologiat

### Frontend (mobiilisovellus)
- **React Native** (0.81.5) — mobiilisovelluksen runko
- **Expo** (54.0.33) — kehitysympäristö ja natiivirajapinnat
- **React Navigation** — navigointi
- **axios** — HTTP-pyynnöt REST API:lle, request-interceptor JWT-tokenin liittämiseen
- **AsyncStorage** — JWT-tokenin tallennus laitteelle
- **expo-calendar** — laiteominaisuus: treenin tallennus puhelimen kalenteriin
- **@react-native-community/datetimepicker** — päivämäärän valinta
- **@react-native-community/slider** — treenin keston valinta liukusäätimellä

### Backend
Sovellus käyttää erikseen rakennettua Spring Boot REST API:a:
- Spring Boot 4 + Spring Security + JWT
- PostgreSQL-tietokanta (tuotanto), H2 (kehitys)
- Deployment CSC Rahti -palvelussa
- Endpointit: `/api/auth`, `/api/users`, `/api/workouts`, `/api/exercises`, `/api/exercisesets`

## Projektin rakenne
```
src/
├── components/        # Näyttökomponentit (Login, WorkoutList, AddExercise, ...)
├── navigation/        # AppNavigator (tab + stack -reititys)
└── services/          # api.js, authService.js, workoutService.js

```

## Asennus ja käynnistys

# Riippuvuudet
npm install

# Käynnistä Expo
npx expo start

Skannaa QR-koodi Expo Go -sovelluksella (iOS/Android) tai aja simulaattorissa.

## Käyttäjäroolit

| Rooli | Oikeudet |
|-------|----------|
| `ROLE_USER` | Omat treenit (CRUD) |
| `ROLE_COACH` | Omat treenit + tietyn käyttäjän treenien katselu ID:llä |
| `ROLE_ADMIN` | Kaikkien käyttäjien tiedot ja treenit |

Rekisteröitymisessä voi valita `USER` tai `COACH`. `ADMIN` luodaan suoraan tietokantaan.
