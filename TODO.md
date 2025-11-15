# TODO: Convert PHP User Management to React Native Expo

## 1. Install Dependencies
- [x] Install @react-native-async-storage/async-storage for local data storage
- [x] Install @react-navigation/native-stack for stack navigation

## 2. Set Up User Context
- [x] Create contexts/UserContext.tsx for managing authentication state

## 3. Create Auth Screens
- [x] Create app/(tabs)/auth/AuthLanding.tsx (equivalent to index.php)
- [x] Create app/(tabs)/auth/LoginScreen.tsx (equivalent to login.php)
- [x] Create app/(tabs)/auth/RegisterScreen.tsx (equivalent to registration.php)
- [x] Create app/(tabs)/auth/DashboardScreen.tsx (equivalent to welcome_page.php)
- [x] Create app/(tabs)/auth/EditUserScreen.tsx (equivalent to edit_user.php)

## 4. Update Navigation
- [x] Modify app/_layout.tsx to include stack navigator for auth screens
- [x] Update app/(tabs)/_layout.tsx to integrate auth flow

## 5. Implement Logic
- [x] Implement user registration, login, logout using AsyncStorage
- [x] Implement user CRUD operations (view, edit, delete) in Dashboard and Edit screens
- [x] Add form validations and error handling

## 6. Testing and Polish
- [x] Test the app on Expo Go
- [x] Handle edge cases (e.g., user not logged in, invalid inputs)
- [x] Ensure UI is responsive and matches PHP app's style
