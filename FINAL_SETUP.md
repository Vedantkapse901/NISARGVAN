# NISARGAVAN - Final Setup Instructions

Your Supabase credentials are now configured! ✅

## Step 1: Create Database Tables (2 minutes)

1. Go to Supabase Dashboard: https://app.supabase.com
2. Select your project (tzpqfqekymhssexjmjft)
3. Click **SQL Editor** in the left sidebar
4. Click **New Query**
5. Copy-paste the entire contents of `supabase_setup.sql`
6. Click **Run**

This will create:
- ✅ Projects table
- ✅ Plots table (with 25 sample plots in groups A-G)
- ✅ Amenities table
- ✅ Nearby Locations table (7 sample locations)
- ✅ Indexes for performance
- ✅ Sample data for NISARGAVAN

## Step 2: Verify Installation

After running the SQL, check that tables are created:
1. Go to **Database** → **Tables** in Supabase
2. You should see 4 tables:
   - `projects` (1 row: NISARGAVAN)
   - `plots` (25 rows: A1-A4, B1-B4, C1-C3, D1-D3, E1-E3, F1-F3, G1-G3)
   - `amenities` (7 rows)
   - `nearby_locations` (7 rows)

## Step 3: Start Development Server

```bash
cd /Users/bhushan/Desktop/PROJECTS/NISARGAVAN
npm run dev
```

Your site will open at: http://localhost:3000

## Step 4: Test the Website

### Homepage
- Click "Explore Plots" button
- Should show project cards and nearby locations

### Projects Page
- Navigate via navbar → "Browse Plots"
- Should display NISARGAVAN project card

### 3D Visualization
- Click "View Plots" on project card
- You should see:
  - ✅ Interactive 3D plot boxes
  - ✅ 25 sample plots (A-G groups)
  - ✅ Group filter buttons
  - ✅ Plot statistics
  - ✅ Plot list grid

### Plot Interaction
- Click on any 3D plot box
- Modal should open showing:
  - Plot name and group
  - Price, size, location, status
  - Amenities list

### Group Filtering
- Click group buttons (A, B, C, etc.)
- Only plots in that group should show in 3D
- Click "All" to show all plots again

## Step 5: Integrate Your Actual Plot Data

The website currently shows 25 sample plots. To add your actual NISARGAVAN plots:

### Option A: Manual Insert (Easiest)
1. Go to Supabase Dashboard
2. Click **plots** table
3. Click **Insert** button
4. Add your plot data one by one

**Fill in these fields:**
- `id`: Unique ID (e.g., "A1", "A2")
- `name`: Plot name
- `group`: Group letter (A-G)
- `size`: Size in sqft (e.g., "1200 sqft")
- `price`: Price in INR (e.g., 2500000)
- `status`: "Available", "Reserved", or "Sold"
- `location`: Location description
- `width`: Width in feet
- `length`: Length in feet

### Option B: CSV Import (Recommended)
1. Prepare CSV file with plot data:
```csv
id,name,group,size,price,status,location,width,length
A1,A1,A,1200 sqft,2500000,Available,North Section,20,30
A2,A2,A,1200 sqft,2500000,Reserved,North Section,20,30
...
```

2. In Supabase, click **plots** table
3. Click **Import data** → **CSV**
4. Upload your CSV file

### Option C: Use sampleData.js
1. Edit `src/utils/sampleData.js`
2. Replace NISARGAVAN_PLOTS array with your actual plots
3. Application will use local data if Supabase is slow

## Step 6: Customize Design

### Brand Colors
Edit `src/index.css`:
```css
:root {
  --primary-color: #2c3e50;      /* Change this */
  --secondary-color: #27ae60;    /* Change this */
  --accent-color: #e74c3c;       /* Change this */
}
```

### Group Colors (3D)
Edit `src/components/Plot3DVisualization.jsx`:
```javascript
const groupColors = {
  'A': 0xffd700,  /* Change these */
  'B': 0x87ceeb,
  'C': 0x90ee90,
  // ... etc
}
```

### Logo/Branding
Edit `src/components/Navbar.jsx`:
```javascript
<Link to="/" className="navbar-brand">
  🏢 NISARGAVAN  {/* Change this */}
</Link>
```

## Step 7: Deploy to Production

### Build for Production
```bash
npm run build
```

Creates optimized `dist/` folder.

### Deploy to Vercel (Recommended)
```bash
npm i -g vercel
vercel
```

### Deploy to Netlify
```bash
npm i -g netlify-cli
netlify deploy --prod --dir=dist
```

### Deploy to Your Own Server
1. Run `npm run build`
2. Upload `dist/` folder to your server
3. Configure your web server to serve index.html for all routes

## Environment Variables

Your `.env` file is already set up with:
- ✅ VITE_SUPABASE_URL
- ✅ VITE_SUPABASE_ANON_KEY

**Keep this file private!** Add `.env` to `.gitignore` (already done).

## File Structure Created

```
/NISARGAVAN/
├── src/
│   ├── components/
│   ├── pages/
│   ├── utils/
│   ├── App.jsx
│   └── index.css
├── .env                    ← Your credentials (DO NOT SHARE!)
├── .env.example
├── supabase_setup.sql      ← Database schema
├── package.json
├── vite.config.js
├── index.html
├── README.md
├── QUICK_START.md
├── DATA_IMPORT_GUIDE.md
├── PROJECT_STRUCTURE.md
└── FINAL_SETUP.md          ← This file
```

## Troubleshooting

### "Cannot read property 'from' of undefined"
- Check your `.env` file has correct credentials
- Verify Supabase project is active

### "Plots not showing in 3D"
- Check Supabase data: Navigate to **plots** table
- Verify plots have group (A-G) assigned
- Check browser console for errors (F12)

### "npm install fails"
- Delete `node_modules/` and `package-lock.json`
- Run `npm install` again
- Ensure Node.js version >= 16

### "3D not rendering"
- Check browser supports WebGL (most modern browsers do)
- Try a different browser
- Check console for Three.js errors

### "Navbar not working"
- Verify React Router is installed
- Check `.env` file is not missing

## Next Steps

✅ **Setup Complete!**

1. ✅ Create database tables (supabase_setup.sql)
2. ✅ Start dev server (npm run dev)
3. ⬜ Import your actual plot data
4. ⬜ Customize colors and branding
5. ⬜ Deploy to production

## Support

### Documentation
- `README.md` - Full technical documentation
- `DATA_IMPORT_GUIDE.md` - Plot data integration
- `PROJECT_STRUCTURE.md` - File organization
- `QUICK_START.md` - Quick reference

### Files to Edit
- **Colors**: `src/index.css` and `Plot3DVisualization.jsx`
- **Branding**: `src/components/Navbar.jsx`
- **Content**: `src/pages/HomePage.jsx`
- **Data**: `src/utils/sampleData.js`

### Resources
- Supabase Docs: https://supabase.com/docs
- React Docs: https://react.dev
- Three.js Docs: https://threejs.org/docs
- Vite Docs: https://vitejs.dev

---

**You're all set! Your NISARGAVAN website is ready to go.** 🚀

Start with: `npm run dev`
