# NISARGAVAN Website - Quick Start Guide

Your complete React + Vite website with 3D plot visualization is ready!

## What's Built ✅

### Frontend (React + Vite)
- ✅ Responsive navbar with multi-project support
- ✅ Homepage with project info and nearby locations
- ✅ Projects listing page
- ✅ Interactive 3D plot visualization (Three.js)
- ✅ Plot detail modal with all information
- ✅ Group filtering (A-G)
- ✅ Professional footer
- ✅ Mobile-responsive design

### Backend (Supabase Ready)
- ✅ Database schema defined
- ✅ Supabase client configured
- ✅ API helper functions ready
- ✅ Sample data structure provided

### 3D Features
- ✅ Interactive 3D plot boxes
- ✅ Real-time group filtering
- ✅ Click-to-view plot details
- ✅ Color-coded groups
- ✅ Optimized Three.js rendering

## 5-Minute Setup

### 1. Install Dependencies
```bash
cd /Users/bhushan/Desktop/PROJECTS/NISARGAVAN
npm install
```

### 2. Set Up Supabase

**Create a Supabase account** at https://supabase.com

1. Create new project
2. Go to SQL Editor
3. Run these commands to create tables:

```sql
-- Projects Table
CREATE TABLE projects (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  location TEXT,
  total_plots INTEGER,
  status TEXT DEFAULT 'Active',
  created_at TIMESTAMP DEFAULT NOW()
);

-- Plots Table
CREATE TABLE plots (
  id TEXT PRIMARY KEY,
  project_id TEXT REFERENCES projects(id),
  name TEXT NOT NULL,
  group TEXT NOT NULL,
  size TEXT,
  price INTEGER,
  status TEXT DEFAULT 'Available',
  location TEXT,
  description TEXT,
  width FLOAT,
  length FLOAT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Insert Sample Project
INSERT INTO projects (id, name, description, location, total_plots) 
VALUES ('nisargavan', 'NISARGAVAN', 'Premium residential plots near Kalu River', 'Sangam, Taluka-Murbad, Dist. Thane', 150);
```

### 3. Add Supabase Credentials

**Create `.env` file** in project root:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

Find these in Supabase Dashboard:
- Settings → API → Project URL & Anon Key

### 4. Start Development Server
```bash
npm run dev
```

Visit: http://localhost:3000

## Import Your Plot Data

### Option 1: Manual Insert (Quick)
1. Go to Supabase Dashboard
2. Click "plots" table
3. Click "Insert" button
4. Add your plot data

### Option 2: CSV Import (Recommended)
1. Create CSV file with your plot data
2. Use `src/utils/sampleData.js` as template
3. Parse CSV and insert to Supabase

See `DATA_IMPORT_GUIDE.md` for detailed instructions.

## Key Files to Know

```
src/
├── components/
│   ├── Plot3DVisualization.jsx    ← 3D visualization magic
│   ├── PlotDetails.jsx             ← Plot info modal
│   ├── Navbar.jsx                  ← Top navigation
│   └── Footer.jsx                  ← Footer
├── pages/
│   ├── HomePage.jsx                ← Landing page
│   ├── ProjectsPage.jsx            ← All projects
│   └── PlotVisualization.jsx       ← 3D plot view
├── utils/
│   ├── supabaseClient.js           ← Database connection
│   └── sampleData.js               ← Sample plot data
└── App.jsx                         ← Main app component
```

## Important Notes

### 2D to 3D Conversion
Your 2D layout image shows the plot groups (A-G) arranged around Kalu River. The 3D visualization:
- Shows each plot as a colored box
- Color = Group (A=Gold, B=Blue, C=Green, etc.)
- Height = Always 2 units (for visibility)
- Click any plot to see details

### Customizing Colors
Edit `src/components/Plot3DVisualization.jsx`:
```javascript
const groupColors = {
  'A': 0xffd700,  // Change these hex colors
  'B': 0x87ceeb,
  'C': 0x90ee90,
  // ... etc
}
```

### Adding More Groups
The system supports A-G. To add more:
1. Update `groupColors` object
2. Update filter buttons (line 58)
3. Update group colors in CSS

## Testing the 3D View

1. Go to http://localhost:3000
2. Click "Explore Plots" or "Browse Plots"
3. You should see 3D visualization
4. Click plot group buttons to filter
5. Click any plot box to see details

## Build for Production

```bash
npm run build
npm run preview
```

## Deploy Options

### Vercel (Recommended - Easiest)
```bash
npm i -g vercel
vercel
```

### Netlify
```bash
npm i -g netlify-cli
netlify deploy
```

### Traditional Hosting
```bash
npm run build
# Upload 'dist' folder to your server
```

## Common Questions

**Q: Where do I add my actual plot data?**
A: See DATA_IMPORT_GUIDE.md for detailed steps

**Q: How do I change the colors?**
A: Edit groupColors in Plot3DVisualization.jsx

**Q: Can I add more groups (H, I, etc.)?**
A: Yes, add colors and update the filter buttons

**Q: How do I customize styling?**
A: Each component has its own .css file

**Q: What if I want 360° virtual tours?**
A: You can integrate Matterport or similar services

## Next Steps

1. ✅ Set up Supabase
2. ✅ Import your plot data
3. ✅ Test 3D visualization
4. ✅ Customize branding/colors
5. ✅ Deploy to production

## Support

### Issues?
- Check browser console for errors (F12)
- Verify Supabase credentials in .env
- Check DATA_IMPORT_GUIDE.md

### Want to customize further?
- Edit component files in `src/`
- Modify colors in `src/index.css`
- Add features to `src/pages/`

## Technology Stack

- **React 18** - UI Framework
- **Vite 5** - Build tool
- **Three.js** - 3D Graphics
- **Supabase** - Backend/Database
- **React Router** - Navigation
- **CSS3** - Styling

---

**You're ready to go!** 🚀

For questions, refer to:
- `README.md` - Full documentation
- `DATA_IMPORT_GUIDE.md` - Data integration
- Component comments - In-code documentation
