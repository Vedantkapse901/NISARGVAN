# NISARGAVAN Project - Complete Structure

## Directory Tree

```
NISARGAVAN/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx                    (Navigation bar with project links)
│   │   ├── Navbar.css
│   │   ├── Footer.jsx                    (Footer with contact info)
│   │   ├── Footer.css
│   │   ├── Plot3DVisualization.jsx       (Main 3D interactive visualization)
│   │   ├── Plot3DVisualization.css
│   │   ├── PlotDetails.jsx               (Modal showing plot information)
│   │   └── PlotDetails.css
│   │
│   ├── pages/
│   │   ├── HomePage.jsx                  (Landing page)
│   │   ├── HomePage.css
│   │   ├── ProjectsPage.jsx              (All projects listing)
│   │   ├── ProjectsPage.css
│   │   ├── PlotVisualization.jsx         (3D plot view page)
│   │   └── PlotVisualization.css
│   │
│   ├── utils/
│   │   ├── supabaseClient.js             (Database connection & helpers)
│   │   └── sampleData.js                 (Sample plot data & utilities)
│   │
│   ├── App.jsx                           (Main app with routing)
│   ├── index.css                         (Global styles & variables)
│   └── main.jsx                          (React entry point)
│
├── index.html                            (HTML template)
├── vite.config.js                        (Vite configuration)
├── package.json                          (Dependencies)
├── .env.example                          (Environment template)
├── .gitignore                            (Git ignore rules)
├── README.md                             (Full documentation)
├── QUICK_START.md                        (5-minute setup guide)
├── DATA_IMPORT_GUIDE.md                  (How to import your data)
└── PROJECT_STRUCTURE.md                  (This file)
```

## File Descriptions

### Core Files

| File | Purpose | Size |
|------|---------|------|
| `src/App.jsx` | Main app component with routing | 350 bytes |
| `src/main.jsx` | React entry point | 200 bytes |
| `index.html` | HTML template | 600 bytes |
| `vite.config.js` | Vite build configuration | 200 bytes |
| `package.json` | Project dependencies | 600 bytes |

### Components

#### Plot3DVisualization (Most Important)
- **File**: `src/components/Plot3DVisualization.jsx`
- **Size**: 850 bytes
- **Purpose**: Interactive 3D visualization using Three.js
- **Features**:
  - Renders plots as 3D boxes
  - Color-codes by group
  - Filters by group (A-G)
  - Click detection for plot selection
  - Lighting and shadows
  - Labels on plots

#### PlotDetails Modal
- **File**: `src/components/PlotDetails.jsx`
- **Size**: 680 bytes
- **Purpose**: Display detailed plot information
- **Shows**:
  - Plot name and group
  - Price, size, location
  - Status (Available/Reserved/Sold)
  - Amenities list
  - Inquiry/booking buttons

#### Navbar & Footer
- **Navbar**: Navigation across pages
- **Footer**: Contact info and links

### Pages

#### HomePage
- Hero section with CTA
- Project overview
- Nearby locations
- Call-to-action buttons

#### ProjectsPage
- List of all projects
- Project cards with details
- Links to 3D visualization

#### PlotVisualization
- 3D plot view
- Group filter panel
- Plot statistics
- Plot list grid
- Detail modal trigger

### Utilities

#### supabaseClient.js
- Supabase configuration
- Database helper functions:
  - `getProjects()` - Fetch all projects
  - `getProject(id)` - Fetch single project
  - `getPlots(projectId)` - Fetch project plots
  - `getPlotsByGroup(projectId, group)` - Filter by group
  - `getPlot(id)` - Fetch single plot details
  - `getNearbyLocations(projectId)` - Fetch amenities

#### sampleData.js
- Sample project data
- Sample plot data
- Sample nearby locations
- CSV parsing function
- Position calculation helper

### Styling

#### Global Styles
- `src/index.css` - CSS variables, base styles

#### Component Styles
Each component has its own .css file:
- `Navbar.css` - Navigation styling
- `Footer.css` - Footer styling
- `Plot3DVisualization.css` - 3D view styling
- `PlotDetails.css` - Modal styling

#### Page Styles
Each page has its own .css file:
- `HomePage.css` - Landing page styling
- `ProjectsPage.css` - Projects listing styling
- `PlotVisualization.css` - Plot view styling

### Documentation

| File | Content |
|------|---------|
| `README.md` | Full project documentation |
| `QUICK_START.md` | 5-minute setup guide |
| `DATA_IMPORT_GUIDE.md` | How to integrate plot data |
| `PROJECT_STRUCTURE.md` | This file |

## Component Hierarchy

```
App
├── Navbar
├── Routes
│   ├── HomePage
│   │   └── (About, Projects, Locations, CTA)
│   ├── ProjectsPage
│   │   └── Project Cards
│   └── PlotVisualization
│       ├── Plot3DVisualization
│       │   ├── 3D Canvas
│       │   ├── Group Filter Panel
│       │   └── Info Hint
│       ├── Plot Stats Cards
│       ├── Plot List Grid
│       └── PlotDetails (Modal)
└── Footer
```

## Data Flow

```
Supabase Database
    ↓
supabaseClient.js (fetch functions)
    ↓
Pages/Components
    ↓
UI Rendering
    ↓
User Interaction (click, filter)
    ↓
Modal/Detail Display
```

## Key Features by File

### 3D Visualization
**Main File**: `Plot3DVisualization.jsx`

Features:
- Three.js scene setup
- Plot box generation
- Color mapping per group
- Mouse interaction (raycasting)
- Responsive canvas
- Group filtering

### Interactive Group Filtering
**Main File**: `Plot3DVisualization.jsx`

Features:
- Group button selector
- Real-time visibility toggle
- Color-coded buttons
- Visual feedback (active state)

### Plot Information Display
**Main File**: `PlotDetails.jsx`

Features:
- Modal overlay
- Property details grid
- Pricing display
- Amenities list
- Status badge
- Action buttons

### Responsive Design
**Files**: All CSS files

Features:
- Mobile-first approach
- Breakpoint at 768px
- Flexible grid layouts
- Touch-friendly buttons

## Database Schema

### Projects Table
```sql
id (TEXT, PRIMARY KEY)
name (TEXT)
description (TEXT)
location (TEXT)
total_plots (INTEGER)
status (TEXT)
created_at (TIMESTAMP)
```

### Plots Table
```sql
id (TEXT, PRIMARY KEY)
project_id (TEXT, FK)
name (TEXT)
group (TEXT)
size (TEXT)
price (INTEGER)
status (TEXT)
location (TEXT)
description (TEXT)
width (FLOAT)
length (FLOAT)
created_at (TIMESTAMP)
```

### Nearby Locations Table
```sql
id (TEXT, PRIMARY KEY)
project_id (TEXT, FK)
name (TEXT)
type (TEXT)
distance (TEXT)
description (TEXT)
created_at (TIMESTAMP)
```

## Import Dependencies

### External Libraries
```javascript
react                    // UI framework
react-dom               // React DOM
react-router-dom        // Client-side routing
three                   // 3D graphics
@supabase/supabase-js  // Backend client
```

### Build Tools
```javascript
vite                    // Build tool
@vitejs/plugin-react    // React plugin for Vite
```

## Environment Variables

```env
VITE_SUPABASE_URL=      // Your Supabase project URL
VITE_SUPABASE_ANON_KEY= // Your Supabase anonymous key
```

## CSS Structure

### Color Scheme
```css
--primary-color: #2c3e50    /* Dark blue-gray */
--secondary-color: #27ae60  /* Green */
--accent-color: #e74c3c     /* Red */
--light-gray: #ecf0f1       /* Light gray */
```

### Group Colors (3D)
```javascript
A: #ffd700  /* Gold */
B: #87ceeb  /* Sky Blue */
C: #90ee90  /* Light Green */
D: #ffa07a  /* Light Salmon */
E: #dda0dd  /* Plum */
F: #f0e68c  /* Khaki */
G: #ffc0cb  /* Pink */
```

## File Sizes

Total Size: ~50 KB (source code)
After build: ~200 KB (minified + gzipped)

## Next Steps

1. **Setup**: Follow QUICK_START.md
2. **Data**: Use DATA_IMPORT_GUIDE.md to import plots
3. **Customize**: Edit CSS and component files
4. **Deploy**: Build and deploy using npm run build

## Development Tips

### Adding New Components
1. Create in `src/components/`
2. Create corresponding .css file
3. Import in App.jsx or parent component

### Adding New Pages
1. Create in `src/pages/`
2. Create corresponding .css file
3. Add route in `App.jsx`

### Modifying 3D Visualization
1. Edit `Plot3DVisualization.jsx`
2. Adjust Three.js geometry/materials
3. Update color scheme
4. Test group filtering

### Database Queries
1. Add helper function in `supabaseClient.js`
2. Use in component with `useEffect` hook
3. Set loading/error states

## Testing Checklist

- [ ] Components render without errors
- [ ] Navigation works across all pages
- [ ] 3D visualization loads
- [ ] Group filtering works
- [ ] Plot modal opens and closes
- [ ] Data loads from Supabase
- [ ] Responsive on mobile
- [ ] All links functional

---

**For detailed setup**, refer to QUICK_START.md
**For data integration**, refer to DATA_IMPORT_GUIDE.md
