# Rihlah App - Bilingual Language System

## Overview
The Rihlah app now supports **English** and **Bahasa Melayu (Malay)** language options. Users can switch between languages seamlessly, and their preference is saved locally.

## Features

### Supported Languages
- 🇬🇧 **English** - Default language
- 🇲🇾 **Bahasa Melayu** - Malay translation

### Key Components

#### 1. Language Context (`/contexts/LanguageContext.tsx`)
- Manages global language state
- Persists language preference to localStorage
- Provides `useLanguage()` hook for components

#### 2. Translations (`/translations/index.ts`)
- Comprehensive translations for all app text
- Organized by feature/component
- Includes interpolation helper for dynamic text

#### 3. Language Selector (`/components/LanguageSelector.tsx`)
- Beautiful UI for switching languages
- Shows flag icons and native names
- Accessible via More Menu

## Usage

### In Components

```tsx
import { useLanguage } from '../contexts/LanguageContext';
import { interpolate } from '../translations';

function MyComponent() {
  const { t, language, setLanguage } = useLanguage();
  
  return (
    <div>
      {/* Simple translation */}
      <h1>{t.dashboard.title}</h1>
      
      {/* Translation with interpolation */}
      <p>{interpolate(t.dashboard.dayOf, { current: 3, total: 7 })}</p>
      
      {/* Current language */}
      <span>Current: {language}</span>
      
      {/* Change language */}
      <button onClick={() => setLanguage('ms')}>Switch to Malay</button>
    </div>
  );
}
```

### Adding New Translations

1. Open `/translations/index.ts`
2. Add your key to both `en` and `ms` objects:

```typescript
export const translations = {
  en: {
    myFeature: {
      title: "My Feature Title",
      description: "Description here",
    }
  },
  ms: {
    myFeature: {
      title: "Tajuk Ciri Saya",
      description: "Penerangan di sini",
    }
  }
};
```

3. Use in components:

```tsx
const { t } = useLanguage();
<h1>{t.myFeature.title}</h1>
```

## How to Access Language Switcher

1. Tap **"More"** in the bottom navigation
2. Look for **"Language / Bahasa"** card under "General" section
3. Tap to open the language selector dialog
4. Choose your preferred language
5. The app will immediately update all text

## Translation Coverage

### Fully Translated Components
✅ Dashboard - Main screen with greetings and quick actions
✅ Bottom Navigation - All nav labels
✅ More Menu - Settings and menu items
✅ Language Selector - Complete bilingual UI

### Translations Available For
- Common UI elements (buttons, labels, actions)
- Dashboard content
- AR Location Guide
- AI Buddy
- Group Tracking
- Footprint Tracker
- Manasik Guide
- Journey Keeper
- More Menu & Settings

## Technical Details

### Storage
- Language preference is stored in `localStorage` with key `rihlah-language`
- Automatically loads user's previous choice on app start
- Falls back to English if no preference is set

### Context Provider
The app is wrapped with `LanguageProvider` in `App.tsx`:

```tsx
<LanguageProvider>
  <div className="min-h-screen bg-white">
    {/* App content */}
  </div>
</LanguageProvider>
```

### Type Safety
All translations are fully typed, providing autocomplete and type checking:

```tsx
// TypeScript knows all available translation keys
const { t } = useLanguage();
t.dashboard.title // ✅ Valid
t.dashboard.invalidKey // ❌ TypeScript error
```

## Interpolation

For dynamic content, use the `interpolate()` helper:

```tsx
import { interpolate } from '../translations';

// Translation: "Day {{current}} of {{total}}"
const text = interpolate(t.dashboard.dayOf, {
  current: 3,
  total: 7
}); // Output: "Day 3 of 7"
```

## Future Enhancements

- Add more languages (Arabic, Urdu, Indonesian, etc.)
- Right-to-left (RTL) support for Arabic
- Region-specific content
- Voice translations for accessibility
- Offline translation support

## Contributing

To add a new language:

1. Create new language object in `/translations/index.ts`
2. Add language to `LanguageSelector.tsx` with flag emoji
3. Update the `Language` type in `LanguageContext.tsx`
4. Translate all keys from English reference

---

**Note**: The language system is designed to be easily extensible. All user-facing text should use the translation system for consistency and future language support.
