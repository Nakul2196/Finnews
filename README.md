# FinNews - Finance News Mobile App

A clean, minimal finance news mobile app built with React Native, Expo, and Firebase.

## 🚀 Features

- **News Feed**: Browse the latest finance news with tag filtering
- **Article Details**: Read full articles with bookmark functionality
- **Bookmarks**: Save and manage your favorite articles (persisted locally)
- **Settings**: App preferences and information
- **Real-time Updates**: Live sync with Firebase Firestore
- **Pull to Refresh**: Update the news feed anytime

## 📱 Tech Stack

- **Framework**: React Native with Expo
- **Language**: JavaScript
- **Navigation**: React Navigation (Stack + Bottom Tabs)
- **Backend**: Firebase Firestore
- **State Management**: React Context + Hooks
- **Local Storage**: AsyncStorage for bookmarks
- **Icons**: Expo Vector Icons (Ionicons)

## 🛠️ Installation & Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Firebase

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or use an existing one
3. Add a web app to your Firebase project
4. Copy your Firebase configuration
5. Open `firebaseConfig.js` and replace the dummy values with your actual config:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID",
};
```

### 3. Set Up Firestore Database

1. In Firebase Console, go to Firestore Database
2. Create a new database (start in test mode for development)
3. Create a collection called `articles`
4. Add sample documents with the following structure:

```javascript
{
  title: "Fed Raises Interest Rates Again",
  subtitle: "The Federal Reserve announced a 0.25% rate hike to combat inflation.",
  tag: "Markets",
  readTime: "3 min read",
  publishedAt: 1704067200000, // Unix timestamp in milliseconds
  publishedAtLabel: "2 hours ago",
  content: "The Federal Reserve has announced another interest rate increase of 0.25%, marking the tenth consecutive hike in its ongoing battle against inflation. This move was widely anticipated by market analysts and comes as consumer prices continue to show signs of cooling. The central bank's decision reflects its commitment to bringing inflation back to its 2% target, even as some economists warn of potential recession risks.\n\nMarket reactions were mixed, with the S&P 500 closing down 0.8% following the announcement. Bond yields rose sharply, with the 10-year Treasury note reaching 4.2%. Fed Chair Jerome Powell indicated that the central bank remains data-dependent and will continue to monitor economic indicators closely.\n\nEconomists are divided on whether this will be the final rate hike of the cycle. Some believe the Fed will pause to assess the cumulative impact of previous increases, while others argue that persistent core inflation may necessitate further action. The decision has significant implications for consumers, particularly those with variable-rate mortgages and credit card debt."
}
```

**Sample articles to add:**

- **Markets**: Stock market updates, trading insights
- **Policy**: Government regulations, economic policies
- **Startups**: Funding news, entrepreneur stories
- **Global**: International finance, world economy
- **Tech**: Fintech innovations, digital banking

### 4. Run the App

```bash
npx expo start
```

Then:
- Press `i` for iOS simulator
- Press `a` for Android emulator
- Scan QR code with Expo Go app on your physical device

## 📁 Project Structure

```
finnews/
├── App.js                          # Main app entry with navigation
├── firebaseConfig.js               # Firebase configuration
├── src/
│   ├── screens/
│   │   ├── HomeScreen.js          # News feed with filtering
│   │   ├── ArticleScreen.js       # Article detail view
│   │   ├── BookmarksScreen.js     # Saved articles
│   │   └── SettingsScreen.js      # App settings
│   ├── components/
│   │   ├── ArticleCard.js         # Article list item
│   │   ├── TagFilterBar.js        # Horizontal tag filter
│   │   └── HeaderTitle.js         # Custom header component
│   └── context/
│       └── BookmarksContext.js    # Bookmarks state management
├── package.json
└── README.md
```

## 🎨 Design Philosophy

- **Clean & Minimal**: Inspired by modern finance apps with lots of white space
- **Original Design**: Unique layout and component structure (not a clone)
- **Calm Blue Accent**: #2563EB as the primary color
- **System Fonts**: No custom fonts, keeping it simple
- **Rounded Cards**: Soft shadows and 18px border radius
- **Professional**: Recruiter-friendly code and UI

## 🔥 Firebase Firestore Schema

**Collection**: `articles`

**Document Fields**:
- `title` (string): Article headline
- `subtitle` (string): Short summary
- `tag` (string): Category (Markets, Policy, Startups, Global, Tech)
- `readTime` (string): Estimated reading time
- `publishedAt` (number): Unix timestamp in milliseconds
- `publishedAtLabel` (string): Human-readable time label
- `content` (string): Full article text

## 📱 Screenshots

(Add your screenshots here after building the app)

## 🔄 Features to Add

- [ ] Dark mode support
- [ ] Push notifications
- [ ] User authentication
- [ ] Share articles
- [ ] Search functionality
- [ ] Offline mode
- [ ] Article comments

## 📄 License

This project is for educational and portfolio purposes.

## 👨‍💻 Author

Built with ❤️ for learning React Native and Firebase

