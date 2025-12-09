# React Native MVVM Sample Project

A complete React Native application demonstrating **MVVM (Model-View-ViewModel)** architecture with **Redux Toolkit** for state management, **Axios** for API calls, and **Firebase** for authentication and data storage.

## 🏗️ Architecture Overview

This project follows the MVVM pattern with a clear separation of concerns:

```
┌─────────────┐
│    View     │ ← React Components (UI Layer)
└──────┬──────┘
       │
       ↓ (dispatch actions / select state)
┌─────────────┐
│  ViewModel  │ ← Redux Slices (State + Logic)
└──────┬──────┘
       │
       ↓ (call services)
┌─────────────┐
│  Service    │ ← API/Firebase Services
└──────┬──────┘
       │
       ↓
┌─────────────┐
│   Model     │ ← TypeScript Interfaces
└─────────────┘
```

### Layer Responsibilities

- **Models** (`src/models/`): TypeScript interfaces defining data structures
- **Views** (`src/views/`): React components for UI presentation
- **ViewModels** (`src/viewmodels/`): Redux Toolkit slices managing state and business logic
- **Services** (`src/services/`): External integrations (Firebase Auth, Firestore, REST API)

## 📁 Project Structure

```
react-native-sample-firebase/
├── src/
│   ├── models/              # Data models (TypeScript interfaces)
│   │   ├── AuthModels.ts
│   │   ├── UserModels.ts
│   │   └── NoteModels.ts
│   ├── viewmodels/          # Redux slices (state + logic)
│   │   ├── authSlice.ts
│   │   ├── usersSlice.ts
│   │   └── notesSlice.ts
│   ├── views/               # React components (screens)
│   │   ├── LoginScreen.tsx
│   │   ├── RegisterScreen.tsx
│   │   ├── HomeScreen.tsx
│   │   ├── UsersScreen.tsx
│   │   └── NotesScreen.tsx
│   ├── services/            # External services
│   │   ├── authService.ts      # Firebase Authentication
│   │   ├── apiService.ts       # Axios REST API
│   │   └── firestoreService.ts # Cloud Firestore
│   ├── navigation/          # Navigation configuration
│   │   └── AppNavigator.tsx
│   └── store/               # Redux store configuration
│       └── store.ts
├── App.tsx                  # Main app component
├── index.js                 # Entry point
└── package.json
```

## 🚀 Features

### Authentication (Firebase Auth)
- User registration with email/password
- User login
- User logout
- Persistent authentication state

### Users List (REST API with Axios)
- Fetch users from JSONPlaceholder API
- Display user information
- Pull-to-refresh functionality
- Error handling

### Notes Management (Cloud Firestore)
- Create notes
- Read notes (with real-time updates)
- Update notes
- Delete notes
- User-specific notes

## 🛠️ Technologies Used

- **React Native** (0.76.5): Cross-platform mobile framework
- **TypeScript**: Type-safe development
- **Redux Toolkit**: State management
- **React Redux**: React bindings for Redux
- **Axios**: HTTP client for API calls
- **Firebase**:
  - Authentication: User management
  - Firestore: NoSQL cloud database
- **React Navigation**: Navigation library
- **react-native-dotenv**: Environment variables

## 📋 Prerequisites

- Node.js (>= 18)
- npm or yarn
- React Native development environment:
  - For iOS: Xcode (macOS only)
  - For Android: Android Studio
- Firebase account

## 🔧 Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

For iOS, also install CocoaPods dependencies:

```bash
cd ios && pod install && cd ..
```

### 2. Firebase Configuration

#### Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable **Authentication** (Email/Password provider)
4. Enable **Cloud Firestore**

#### iOS Setup

1. In Firebase Console, add an iOS app
2. Download `GoogleService-Info.plist`
3. Place it in the `ios/FirebaseSample/` directory
4. Update `ios/FirebaseSample/AppDelegate.mm`:

```objc
#import <Firebase.h>

- (BOOL)application:(UIApplication *)application didFinishLaunchingWithOptions:(NSDictionary *)launchOptions
{
  [FIRApp configure]; // Add this line
  // ... rest of the code
}
```

#### Android Setup

1. In Firebase Console, add an Android app
2. Download `google-services.json`
3. Place it in the `android/app/` directory
4. Update `android/build.gradle`:

```gradle
buildscript {
  dependencies {
    classpath 'com.google.gms:google-services:4.4.0'
  }
}
```

5. Update `android/app/build.gradle`:

```gradle
apply plugin: 'com.google.gms.google-services' // Add at bottom
```

### 3. Environment Variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Update `.env` with your Firebase credentials (optional - Firebase SDK uses config files):

```
FIREBASE_API_KEY=your-api-key
FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_STORAGE_BUCKET=your-project.appspot.com
FIREBASE_MESSAGING_SENDER_ID=your-sender-id
FIREBASE_APP_ID=your-app-id
API_BASE_URL=https://jsonplaceholder.typicode.com
```

### 4. Firestore Security Rules

In Firebase Console, set up Firestore security rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /notes/{noteId} {
      allow read, write: if request.auth != null && 
                           request.auth.uid == resource.data.userId;
      allow create: if request.auth != null && 
                      request.auth.uid == request.resource.data.userId;
    }
  }
}
```

## 🏃 Running the App

### Start Metro Bundler

```bash
npm start
```

### Run on iOS

```bash
npm run ios
# or
npx react-native run-ios
```

### Run on Android

```bash
npm run android
# or
npx react-native run-android
```

## 📱 App Flow

1. **Launch**: User sees login screen
2. **Register**: Create new account with email/password
3. **Login**: Authenticate with credentials
4. **Home**: Dashboard with navigation options
5. **Users**: View list of users from REST API (Axios demo)
6. **Notes**: Manage personal notes with Firestore (CRUD operations)
7. **Logout**: Sign out and return to login

## 🧪 Testing the App

### Test Authentication

1. Open the app
2. Navigate to Register screen
3. Create account with: `test@example.com` / `password123`
4. Login with the same credentials

### Test API Integration

1. After login, tap "View Users (API)"
2. Users list will be fetched from JSONPlaceholder API
3. Pull down to refresh the list

### Test Firestore

1. From home, tap "My Notes (Firestore)"
2. Tap the `+` button to create a note
3. Add title and content, save
4. Edit or delete notes using the action buttons

## 🔍 MVVM Pattern Explained

### Example: User Login Flow

1. **View** (`LoginScreen.tsx`):
   - User enters email/password
   - Dispatches `loginUser()` action on button press

2. **ViewModel** (`authSlice.ts`):
   - `loginUser` async thunk is triggered
   - Calls the auth service
   - Updates Redux state (loading, user, error)

3. **Service** (`authService.ts`):
   - Calls Firebase Auth API
   - Returns user data or throws error

4. **Model** (`AuthModels.ts`):
   - Defines `User` and `AuthState` interfaces
   - Ensures type safety

## 🎯 Key Concepts

### Redux Toolkit

- **Slices**: Combine reducers and actions
- **Async Thunks**: Handle asynchronous operations
- **Typed Hooks**: `useAppDispatch` and `useAppSelector` for TypeScript

### Services Separation

- Each external integration is isolated
- Easy to mock for testing
- Single responsibility principle

### TypeScript Benefits

- Type safety across the app
- Better IDE autocomplete
- Fewer runtime errors

## 🐛 Troubleshooting

### Firebase Not Working

- Verify `GoogleService-Info.plist` (iOS) and `google-services.json` (Android) are in place
- Check Firebase console for enabled services
- Rebuild the app after adding Firebase config files

### Metro Bundler Issues

```bash
npm start -- --reset-cache
```

### iOS Build Errors

```bash
cd ios
pod deintegrate
pod install
cd ..
```

### Android Build Errors

```bash
cd android
./gradlew clean
cd ..
```

## 📚 Learn More

- [React Native Documentation](https://reactnative.dev/)
- [Redux Toolkit Documentation](https://redux-toolkit.js.org/)
- [Firebase Documentation](https://firebase.google.com/docs)
- [React Navigation Documentation](https://reactnavigation.org/)

## 📄 License

This is a sample project for educational purposes. Feel free to use it as a template for your own projects.

## 🤝 Contributing

This is a sample project, but suggestions and improvements are welcome!

---

**Note**: This project uses JSONPlaceholder API for demonstration. Replace with your own API endpoints in production.
