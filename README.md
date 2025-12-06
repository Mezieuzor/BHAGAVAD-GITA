SETUP INSTRUCTIONS HERE

# sv

Everything you need to build a Svelte project, powered by [`sv`](https://github.com/sveltejs/cli).

## Creating a project

If you're seeing this, you've probably already done this step. Congrats!

```sh
# create a new project in the current directory
npx sv create

# create a new project in my-app
npx sv create my-app
```

## Developing

Once you've created a project and installed dependencies with `npm install` (or `pnpm install` or `yarn`), start a development server:

```sh
npm run dev

# or start the server and open the app in a new browser tab
npm run dev -- --open
```

## Building

To create a production version of your app:

```sh

npm run build
```

You can preview the production build with `npm run preview`.








# Bhagavad Gita Web Application - Project Documentation

## 📋 Project Overview

This project is a Svelte-based recreation of the Bhagavad Gita web page from `sanskrit.ie/gita.php`. The application provides an interactive interface for reading and exploring the 18 chapters of the Bhagavad Gita, with features including chapter navigation, verse display, font size control, audio playback, and projector mode.

---

## 🎯 Project Scope

**Primary Goal**: Recreate the single page at `sanskrit.ie/gita.php` as a fully functional Svelte application with all visible design elements and interactive features.

**Technologies**:
- **Framework**: Svelte (latest stable version)
- **Styling**: CSS (custom styles matching the original design)
- **API**: REST API from `sanskrit.ie/api/geeta.php`

---

## 🌐 API Documentation

### Base URL
```
https://sanskrit.ie/api/geeta.php
```

### Endpoints

#### 1. Get Chapter Verses
**Endpoint**: `GET /?q={chapter_number}`

**Description**: Fetches all verses for a specific chapter of the Bhagavad Gita.

**Parameters**:
- `q` (required): Chapter number (1-18)

**Example Requests**:
```
GET https://sanskrit.ie/api/geeta.php?q=1
GET https://sanskrit.ie/api/geeta.php?q=2
GET https://sanskrit.ie/api/geeta.php?q=18
```

**Expected Response Structure** (based on typical Bhagavad Gita APIs):
```json
{
  "status": 200,
  "message": "Success",
  "data": {
    "chapter": 1,
    "chapter_name": "Arjuna Vishada Yoga",
    "chapter_name_sanskrit": "अर्जुनविषादयोग",
    "chapter_summary": "...",
    "verse_count": 47,
    "verses": [
      {
        "verse_number": 1,
        "text_sanskrit": "धृतराष्ट्र उवाच...",
        "text_transliteration": "dhṛtarāṣṭra uvāca...",
        "text_translation": "Dhritarashtra said...",
        "word_meanings": "...",
        "audio_url": "..."
      }
    ]
  }
}
```

**Error Response**:
```json
{
  "status": 404,
  "message": "Bad Request. Please try again!",
  "data": [],
  "error": "required parameter not found"
}
```

**Chapter Range**: Fixed 18 chapters (as per the Bhagavad Gita)

---

## 🎨 Design Specifications

### Layout Structure

```
┌─────────────────────────────────────────────────────┐
│                    HEADER                            │
│  ┌──────────────────────────────────────────────┐  │
│  │  Logo + Navigation Menu                       │  │
│  └──────────────────────────────────────────────┘  │
├─────────────────────────────────────────────────────┤
│                                                      │
│              BHAGAVAD GITA BANNER                   │
│         (Gita open book illustration)               │
│                                                      │
├─────────────────────────────────────────────────────┤
│                                                      │
│  ┌────────────┐  ┌──────────────────────────────┐ │
│  │  GITA      │  │                               │ │
│  │  CHAPTERS  │  │    VERSE DISPLAY AREA        │ │
│  │            │  │                               │ │
│  │  < Back    │  │  Font Controls + Projector   │ │
│  │            │  │                               │ │
│  │  CHAPTER 1 │  │  ┌─────────────────────────┐ │ │
│  │  CHAPTER 2 │  │  │  Verse Content          │ │ │
│  │  CHAPTER 3 │  │  │  (Sanskrit text)        │ │ │
│  │  ...       │  │  └─────────────────────────┘ │ │
│  │  CHAPTER 18│  │                               │ │
│  │            │  │  Audio Player                 │ │
│  └────────────┘  └──────────────────────────────┘ │
│                                                      │
├─────────────────────────────────────────────────────┤
│                    FOOTER                            │
│  Info Section + Contact + Copyright                 │
└─────────────────────────────────────────────────────┘
```

### Color Scheme

Based on the website analysis:
- **Primary Background**: White (#ffffff)
- **Secondary Background**: Light gray/beige for sections
- **Text Colors**: 
  - Primary: Dark gray/black (#333333)
  - Sanskrit text: Traditional saffron/orange tones
- **Accent Colors**: 
  - Orange/saffron for highlights
  - Dark for navigation elements
- **Border Colors**: Light gray (#ddd)

### Typography

- **Sanskrit Text**: Devanagari script font (e.g., Noto Sans Devanagari, Kokila)
- **English Text**: Sans-serif (Arial, Helvetica)
- **Font Sizes**: 
  - Dynamic range: 12px - 65px (adjustable via slider)
  - Default: ~18-20px

### Key Visual Elements

1. **Logo**: Sanskrit.ie logo in header (top-left)
2. **Banner Image**: Gita open book illustration (`images/gita_open.png`)
3. **Navigation**: Dropdown menus for Āyurveda, Yogasūtras, Upaniṣads, Sanskrit
4. **Icons**: Projector mode icon

---

## 🔧 Feature Requirements

### 1. Chapter Navigation (Left Sidebar)

**Functionality**:
- Display all 18 chapters as clickable list items
- "< Back" button at the top to return to chapter list
- Active chapter should be highlighted
- Smooth scrolling to verse area on chapter selection

**UI States**:
- Default: Show chapter list
- Active: Highlight selected chapter
- Hover: Visual feedback on hover

**Data Structure**:
```javascript
chapters = [
  { id: 1, name: "Arjuna Vishada Yoga", name_sanskrit: "अर्जुनविषादयोग", verses: 47 },
  { id: 2, name: "Sankhya Yoga", name_sanskrit: "सांख्ययोग", verses: 72 },
  // ... 18 total
]
```

### 2. Verse Display Area

**Components**:
- Chapter title (Sanskrit + English)
- Chapter summary/description
- Individual verse cards with:
  - Verse number
  - Sanskrit text (Devanagari script)
  - Transliteration
  - Translation
  - Word meanings

**Layout**:
- Verses displayed in scrollable container
- Clean card-based design
- Responsive padding and margins

### 3. Font Size Control

**Functionality**:
- Slider input (range: 12px - 65px)
- Real-time adjustment of Sanskrit text size
- Numeric display showing current size
- Persistent across verse navigation (within session)

**UI Elements**:
```
Font Size: [========○====] 32px
           12px         65px
```

### 4. Projector Mode

**Functionality**:
- Toggle button with projector icon
- Switches to fullscreen presentation mode
- High contrast display
- Large text size
- Minimal UI (hide navigation, focus on verse)
- Exit button to return to normal mode

**Design**:
- Dark background with light text OR
- Clean white background with large text
- Center-aligned content
- Keyboard navigation support (arrow keys)

### 5. Audio Player

**Functionality**:
- HTML5 audio element
- Play/pause button
- Progress bar
- Volume control
- Audio file URL from API response

**States**:
- Loading
- Playing
- Paused
- Error handling for missing audio

### 6. Modal/Popup

**Use Case**: "Data Not Found" error message
- Close button (X)
- Centered overlay
- Backdrop blur effect

---

## 📱 Responsive Design Requirements

### Breakpoints

```css
/* Mobile First Approach */
/* Small devices (phones, 576px and down) */
@media (max-width: 576px) { }

/* Medium devices (tablets, 768px and down) */
@media (max-width: 768px) { }

/* Large devices (desktops, 992px and up) */
@media (min-width: 992px) { }

/* Extra large devices (large desktops, 1200px and up) */
@media (min-width: 1200px) { }
```

### Mobile Adaptations

1. **Navigation**:
   - Hamburger menu for main navigation
   - Collapsible chapter sidebar

2. **Layout**:
   - Stack chapter list above verse area
   - Full-width components
   - Adjust padding and margins

3. **Controls**:
   - Touch-friendly button sizes (min 44x44px)
   - Larger font size slider
   - Simplified projector mode

4. **Typography**:
   - Adjust base font sizes for readability
   - Maintain Sanskrit text legibility

---

## 🏗️ Component Architecture

### Recommended Svelte Component Structure

```
src/
├── lib/
│   ├── components/
│   │   ├── Header.svelte          # Main navigation header
│   │   ├── ChapterSidebar.svelte  # Chapter navigation list
│   │   ├── VerseDisplay.svelte    # Individual verse card
│   │   ├── VerseList.svelte       # Container for verses
│   │   ├── FontControls.svelte    # Font size slider + projector
│   │   ├── AudioPlayer.svelte     # Audio playback controls
│   │   ├── ProjectorMode.svelte   # Fullscreen projector view
│   │   ├── Modal.svelte           # Error/info modal
│   │   └── Footer.svelte          # Footer with links/contact
│   ├── stores/
│   │   ├── gitaStore.js           # Svelte store for app state
│   │   └── apiStore.js            # API call management
│   ├── utils/
│   │   ├── api.js                 # API functions
│   │   └── constants.js           # Chapter data, config
│   └── styles/
│       ├── global.css             # Global styles
│       └── variables.css          # CSS custom properties
├── routes/
│   └── +page.svelte               # Main Gita page
├── app.html                       # HTML template
└── app.css                        # Base styles
```

### State Management

**Svelte Stores**:
```javascript
// gitaStore.js
import { writable } from 'svelte/store';

export const currentChapter = writable(null);
export const verses = writable([]);
export const fontSize = writable(20);
export const isProjectorMode = writable(false);
export const isLoading = writable(false);
export const error = writable(null);
```

---

## 🔌 API Integration

### API Service Implementation

```javascript
// lib/utils/api.js
const API_BASE_URL = 'https://sanskrit.ie/api/geeta.php';

export async function fetchChapterVerses(chapterNumber) {
  try {
    const response = await fetch(`${API_BASE_URL}?q=${chapterNumber}`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    
    if (data.status === 404) {
      throw new Error(data.message);
    }
    
    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
}
```

### Error Handling

**Scenarios to Handle**:
1. Network errors (no internet connection)
2. API down (500 errors)
3. Invalid chapter number
4. Empty response
5. Malformed JSON

**User Feedback**:
- Loading spinner during API calls
- Error modal with retry option
- "Data Not Found" message for empty results
- Fallback UI for errors

---

## 🎭 Interactive Features Implementation

### 1. Chapter Selection

```svelte
<script>
  import { currentChapter, verses, isLoading } from '$lib/stores/gitaStore';
  import { fetchChapterVerses } from '$lib/utils/api';
  
  async function selectChapter(chapterNum) {
    $isLoading = true;
    try {
      const data = await fetchChapterVerses(chapterNum);
      $verses = data.verses;
      $currentChapter = chapterNum;
    } catch (error) {
      // Handle error
    } finally {
      $isLoading = false;
    }
  }
</script>
```

### 2. Font Size Control

```svelte
<script>
  import { fontSize } from '$lib/stores/gitaStore';
  
  function handleFontChange(event) {
    $fontSize = parseInt(event.target.value);
  }
</script>

<div class="font-controls">
  <label>Font Size:</label>
  <input 
    type="range" 
    min="12" 
    max="65" 
    bind:value={$fontSize}
    on:input={handleFontChange}
  />
  <span>{$fontSize}px</span>
</div>
```

### 3. Projector Mode Toggle

```svelte
<script>
  import { isProjectorMode } from '$lib/stores/gitaStore';
  
  function toggleProjectorMode() {
    $isProjectorMode = !$isProjectorMode;
    
    if ($isProjectorMode) {
      document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  }
</script>
```

---

## 📦 Data Models

### Chapter Model

```typescript
interface Chapter {
  id: number;
  name: string;
  name_sanskrit: string;
  name_transliteration: string;
  summary: string;
  verse_count: number;
}
```

### Verse Model

```typescript
interface Verse {
  verse_number: number;
  chapter: number;
  text_sanskrit: string;
  text_transliteration: string;
  text_translation: string;
  word_meanings?: string;
  audio_url?: string;
}
```

### API Response Model

```typescript
interface ApiResponse {
  status: number;
  message: string;
  data: {
    chapter: number;
    chapter_name: string;
    chapter_name_sanskrit: string;
    chapter_summary: string;
    verse_count: number;
    verses: Verse[];
  };
  error?: string;
}
```

---

## 🧪 Testing Requirements

### Unit Tests
- API functions (mock responses)
- Store mutations
- Utility functions

### Integration Tests
- Chapter selection flow
- Font size changes
- Projector mode toggle
- Error handling

### E2E Tests
- Full user journey: select chapter → read verses → adjust font → play audio
- Responsive design on different viewports
- Accessibility (keyboard navigation, screen readers)

---

## ♿ Accessibility Requirements

### WCAG 2.1 Level AA Compliance

1. **Keyboard Navigation**:
   - All interactive elements accessible via Tab
   - Chapter selection with arrow keys
   - Projector mode toggle with Enter/Space

2. **Screen Reader Support**:
   - Semantic HTML elements
   - ARIA labels for controls
   - Alt text for images
   - Proper heading hierarchy

3. **Color Contrast**:
   - Text: minimum 4.5:1 ratio
   - Large text: minimum 3:1 ratio
   - UI controls: minimum 3:1 ratio

4. **Focus Indicators**:
   - Visible focus states for all interactive elements
   - High contrast focus rings

5. **Text Alternatives**:
   - Sanskrit text with transliteration
   - Audio descriptions where applicable

---

## 🚀 Performance Optimization

### Best Practices

1. **Code Splitting**:
   - Lazy load components
   - Dynamic imports for routes

2. **Image Optimization**:
   - Compress banner image
   - Use modern formats (WebP)
   - Lazy loading for images

3. **API Caching**:
   - Cache chapter data in store
   - Service worker for offline support
   - Local storage for persistent state

4. **Bundle Size**:
   - Tree shaking unused code
   - Minimize external dependencies
   - Analyze bundle with tools

---

## 📚 Chapter Information Reference

### All 18 Chapters

```javascript
export const CHAPTERS = [
  { id: 1, name: "Arjuna Vishada Yoga", verses: 47 },
  { id: 2, name: "Sankhya Yoga", verses: 72 },
  { id: 3, name: "Karma Yoga", verses: 43 },
  { id: 4, name: "Jnana Karma Sanyasa Yoga", verses: 42 },
  { id: 5, name: "Karma Sanyasa Yoga", verses: 29 },
  { id: 6, name: "Dhyana Yoga", verses: 47 },
  { id: 7, name: "Jnana Vijnana Yoga", verses: 30 },
  { id: 8, name: "Aksara Brahma Yoga", verses: 28 },
  { id: 9, name: "Raja Vidya Raja Guhya Yoga", verses: 34 },
  { id: 10, name: "Vibhuti Yoga", verses: 42 },
  { id: 11, name: "Visvarupa Darsana Yoga", verses: 55 },
  { id: 12, name: "Bhakti Yoga", verses: 20 },
  { id: 13, name: "Ksetra Ksetrajna Vibhaga Yoga", verses: 35 },
  { id: 14, name: "Gunatraya Vibhaga Yoga", verses: 27 },
  { id: 15, name: "Purusottama Yoga", verses: 20 },
  { id: 16, name: "Daivasura Sampad Vibhaga Yoga", verses: 24 },
  { id: 17, name: "Sraddhatraya Vibhaga Yoga", verses: 28 },
  { id: 18, name: "Moksa Sanyasa Yoga", verses: 78 }
];
```

---

## 🛠️ Development Setup

### Prerequisites
```bash
Node.js >= 18.x
npm >= 9.x
```

### Installation
```bash
# Create new Svelte project
npm create svelte@latest bhagavad-gita-app
cd bhagavad-gita-app

# Install dependencies
npm install

# Install additional packages (if needed)
npm install -D @sveltejs/adapter-auto
```

### Development
```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 🗂️ Project Deliverables

### Required Files
1. **Source Code**:
   - All Svelte components
   - Store files
   - Utility functions
   - Style files

2. **Documentation**:
   - README.md with setup instructions
   - API integration guide
   - Component documentation

3. **Assets**:
   - Images (logo, banner)
   - Icons
   - Fonts (if custom)

4. **Configuration**:
   - `svelte.config.js`
   - `vite.config.js`
   - `package.json`

---

## 🐛 Known Issues & Limitations

### API Limitations
- API response structure needs verification
- Audio URLs may not be available for all verses
- Rate limiting (if applicable)
- CORS issues (may need proxy)

### Browser Compatibility
- Test across modern browsers (Chrome, Firefox, Safari, Edge)
- Fullscreen API support varies
- Audio playback restrictions on mobile

---

## 🔮 Future Enhancements

### Potential Features
1. Search functionality across verses
2. Bookmark favorite verses
3. Multiple translations
4. Dark mode toggle
5. Verse comparison view
6. Share verse functionality
7. Print-friendly format
8. Offline mode
9. Multi-language support
10. Reading progress tracking

---

## 📞 Support & Resources

### Useful Links
- **Original Website**: https://sanskrit.ie/gita.php
- **API Endpoint**: https://sanskrit.ie/api/geeta.php
- **Svelte Documentation**: https://svelte.dev/docs
- **Bhagavad Gita Resources**: Various open-source APIs

### Contact
For questions about the original website:
- Email: Contact information from original site
- Phone: +353 (1) 668 0828

---

## 📄 License

This project recreates a public educational resource. Respect the original content creators and maintain proper attribution.

**Original Website**: © 2025 Rutger Kortenhorst

---

## 📝 Notes for Developers

### Important Considerations

1. **API Testing**: Test the API endpoint extensively to understand the exact response structure
2. **Font Loading**: Ensure Devanagari fonts load properly for Sanskrit text
3. **State Persistence**: Consider using localStorage to save user preferences
4. **Error Boundaries**: Implement comprehensive error handling
5. **Loading States**: Provide feedback during API calls
6. **Accessibility**: Test with screen readers and keyboard navigation
7. **Performance**: Monitor bundle size and load times
8. **Mobile Testing**: Thoroughly test on actual mobile devices

### Development Workflow

1. Set up project structure
2. Implement basic layout
3. Create chapter navigation
4. Integrate API
5. Implement verse display
6. Add interactive features (font, projector, audio)
7. Style and responsive design
8. Testing and debugging
9. Performance optimization
10. Deployment

---

**Document Version**: 1.0  
**Last Updated**: December 2025  
**Status**: Ready for Implementation




SCREENSHOT of recreated site




<img width="1919" height="868" alt="Screenshot 2025-12-06 9 24 40 PM" src="https://github.com/user-attachments/assets/1e10a221-0c62-47f3-9b33-c21b724eee29" />



<img width="1919" height="868" alt="Screenshot 2025-12-06 9 24 31 PM" src="https://github.com/user-attachments/assets/47571bc0-5d92-482f-ad17-e6825de7f870" />


<img width="1919" height="868" alt="Screenshot 2025-12-06 9 26 19 PM" src="https://github.com/user-attachments/assets/df4e7a62-c66f-4c7a-bc3a-dffea1add018" />


<img width="1919" height="868" alt="Screenshot 2025-12-06 9 26 37 PM" src="https://github.com/user-attachments/assets/da541219-b8b7-4546-aa12-0e185985ff7a" />

<img width="1919" height="868" alt="Screenshot 2025-12-06 9 27 22 PM" src="https://github.com/user-attachments/assets/7961d955-7265-4a1c-838f-0f3d76503365" />

<img width="1919" height="868" alt="Screenshot 2025-12-06 9 27 32 PM" src="https://github.com/user-attachments/assets/4afdc236-fae7-4133-a03f-7ff1d2f30a35" />
<img width="1919" height="868" alt="Screenshot 2025-12-06 9 30 54 PM" src="https://github.com/user-attachments/assets/5d376760-d5c9-48b4-839c-5cefa5bb1345" />
<img width="1919" height="868" alt="Screenshot 2025-12-06 9 30 27 PM" src="https://github.com/user-attachments/assets/66525139-6d63-4a84-a955-e0bada7456fa" />
<img width="1852" height="858" alt="Screenshot 2025-12-06 9 32 48 PM" src="https://github.com/user-attachments/assets/e50cba4d-0cfe-4426-bda5-cffa85acf0f4" />
<img width="1919" height="868" alt="Screenshot 2025-12-06 9 32 24 PM" src="https://github.com/user-attachments/assets/04193522-6088-4a59-83ac-20b67b6d829d" />
<img width="1852" height="858" alt="Screenshot 2025-12-06 9 33 18 PM" src="https://github.com/user-attachments/assets/91dd53ce-91f0-489c-b6fc-4e0f016213b3" />
<img width="1852" height="858" alt="Screenshot 2025-12-06 9 33 32 PM" src="https://github.com/user-attachments/assets/668fe6c4-f447-40a6-8af5-3af34c842d34" />
<img width="1852" height="858" alt="Screenshot 2025-12-06 9 34 23 PM" src="https://github.com/user-attachments/assets/4d579bf4-9b0b-4f06-b610-5910bd6d6bb7" />
<img width="1852" height="858" alt="Screenshot 2025-12-06 9 35 10 PM" src="https://github.com/user-attachments/assets/9e6e3731-9040-42c6-a527-558813282aab" />
<img width="1852" height="858" alt="Screenshot 2025-12-06 9 35 30 PM" src="https://github.com/user-attachments/assets/8cf7cada-48cf-4de1-9a07-4eee1bd7c546" />
<img width="1852" height="858" alt="Screenshot 2025-12-06 9 35 21 PM" src="https://github.com/user-attachments/assets/11806064-5349-4e8e-89b1-2a02ad69be17" />
<img width="1852" height="858" alt="Screenshot 2025-12-06 9 36 39 PM" src="https://github.com/user-attachments/assets/792c8b82-fa61-43c7-8118-64d3ab9df09a" />
<img width="1852" height="858" alt="Screenshot 2025-12-06 9 36 57 PM" src="https://github.com/user-attachments/assets/f7551e0a-3101-4c61-a86c-d97302ed6f7a" />

> To deploy your app, you may need to install an [adapter](https://svelte.dev/docs/kit/adapters) for your target environment.
