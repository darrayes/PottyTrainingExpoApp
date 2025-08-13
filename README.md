# Potty Training Assistant App

A mobile application designed to assist caregivers in potty training non-verbal children with severe autism.

## Features

- **Onboarding & Personalization**: Set up the app with your child's routine
- **Focus Timer Management**: Create and manage observation timers
- **Event Logging**: Quickly log events with one-tap buttons
- **Analytics & Reports**: Visualize patterns and correlations
- **Settings & Synchronization**: Configure quiet hours and manage data

## Getting Started

### Prerequisites

- Node.js
- Expo CLI
- Android/iOS device or emulator

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npx expo start
   ```

### Running the App

- **iOS**: `npx expo start --ios`
- **Android**: `npx expo start --android`
- **Web**: `npx expo start --web`

## Project Structure

```
src/
├── components/     # Reusable UI components
├── hooks/          # Custom React hooks
├── models/         # Data models and interfaces
├── navigation/     # App navigation setup
├── screens/        # Screen components
└── utils/          # Utility functions
```

## Technical Stack

- **Framework**: React Native with Expo
- **Navigation**: Expo Router
- **State Management**: React Hooks
- **Data Storage**: AsyncStorage
- **UI Components**: React Native Paper

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a pull request

## License

This project is licensed under the MIT License.