# Assets Folder

This folder should contain your app's image assets for Expo.

## Required Assets

For a complete Expo app, you need these files:

1. **icon.png** (1024x1024)
   - App icon shown on home screen
   - Should be a square PNG

2. **splash.png** (1284x2778 or similar)
   - Loading screen when app starts
   - Can be your logo on white background

3. **adaptive-icon.png** (1024x1024, Android only)
   - Adaptive icon for Android devices
   - Should have transparent background with your icon in the center

4. **favicon.png** (48x48, Web only)
   - Browser tab icon if you deploy to web

## Quick Solution for Testing

You can use Expo's default assets temporarily:
1. Run `npx expo start`
2. Expo will auto-generate placeholder assets if missing

Or create simple placeholder images:
- Use any design tool (Figma, Canva, etc.)
- Create a simple icon with "FN" or newspaper icon
- Export as PNG with the sizes above

## Design Suggestions for FinNews

**Icon Ideas:**
- Newspaper icon in blue (#2563EB)
- "FN" monogram in modern font
- Graph/chart icon representing finance
- Minimal, clean design matching the app style

**Splash Screen:**
- White background
- App icon or logo centered
- Optional: "FinNews" text below icon

## Tools to Create Assets

- **Figma**: Free, browser-based
- **Canva**: Templates for app icons
- **Icon generators**: Many free online tools
- **AI tools**: Use ChatGPT/DALL-E for icon generation

---

Don't worry too much about assets during development - Expo will use defaults if files are missing!

