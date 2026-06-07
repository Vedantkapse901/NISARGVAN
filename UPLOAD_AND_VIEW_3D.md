# Upload Your Actual Plots & View in 3D - Quick Guide

## Your Plot Data Summary

✅ **File**: `nisargavan_actual_plots.csv`
✅ **Total Plots**: 141 plots extracted from your 2D layout
✅ **Groups**: A (3), B (16), C (20), D (40), E (11), F (19), G (22)
✅ **River View**: All Group G plots face Kalu River

## Step 1: Delete Old Sample Data (Optional)

If you already uploaded the sample data, clean it first:

1. Go to **Supabase Dashboard**
2. Go to **Database** → **plots** table
3. Select all rows (checkbox at top)
4. Click **Delete** (or use SQL below)

**Or run this SQL:**
```sql
DELETE FROM plots WHERE project_id = 'nisargavan';
```

## Step 2: Upload Your Actual CSV

### Method 1: CSV Import (Easiest)

1. **Go to Supabase Dashboard**: https://app.supabase.com
2. Click **Database** → **plots** table
3. Click **↓ Import data** button
4. Select **CSV**
5. Choose file: `nisargavan_actual_plots.csv`
6. Click **Import**

✅ All 141 plots will be uploaded instantly!

### Method 2: Via SQL (Alternative)

Copy the CSV data and import via SQL Editor.

## Step 3: Verify Upload

Check that all plots are in database:

**In Supabase Dashboard:**
1. Go to **plots** table
2. You should see **141 rows**
3. Scroll through to verify plot names (A1, B1, C1... G22)

**Or run SQL:**
```sql
SELECT COUNT(*) FROM plots WHERE project_id = 'nisargavan';
-- Should return: 141

SELECT "group", COUNT(*) FROM plots GROUP BY "group" ORDER BY "group";
-- Should show:
-- A: 3
-- B: 16
-- C: 20
-- D: 40
-- E: 11
-- F: 19
-- G: 22
```

## Step 4: Run Development Server

```bash
cd /Users/bhushan/Desktop/PROJECTS/NISARGAVAN
npm run dev
```

Browser opens to: http://localhost:3000

## Step 5: View 3D Layout

### Navigate to 3D View:
1. Homepage appears
2. Click **"Explore Plots"** or **"Browse Plots"**
3. Click **"View Plots"** on NISARGAVAN card
4. You'll see the **Interactive 3D Visualization**

## Step 6: Explore 3D Features

### See All 141 Plots
- 3D visualization shows all plots as colored boxes
- Each group has unique color:
  - 🟨 Group A (Gold) - 3 plots
  - 🔵 Group B (Blue) - 16 plots
  - 🟢 Group C (Green) - 20 plots
  - 🟠 Group D (Salmon) - 40 plots
  - 💜 Group E (Plum) - 11 plots
  - 🟡 Group F (Khaki) - 19 plots
  - 🩷 Group G (Pink) - 22 plots

### Filter by Group
1. Click group button (A, B, C, D, E, F, or G)
2. 3D view updates to show ONLY that group
3. Click "All" to see all plots again

### View Plot Details
1. Click any 3D plot box
2. Modal opens showing:
   - Plot name (A1, B15, G22, etc.)
   - Group letter
   - Price (₹2.4L - ₹4.5L)
   - Size (1200-2200 sqft)
   - Status (Available/Reserved/Sold)
   - Location description
   - Dimensions (20×30 ft to 35×42 ft)

### Interact with 3D
- **Rotate**: Click & drag on canvas
- **Zoom**: Mouse wheel or pinch
- **Pan**: Right-click & drag (or Cmd+Click on Mac)

## Step 7: Customize (Optional)

### Edit Plot Prices
If you want to update prices:

1. Edit `nisargavan_actual_plots.csv`
2. Change price column values
3. Delete old data from Supabase
4. Re-import updated CSV

### Edit Colors
If you want different group colors:

1. Edit `src/components/Plot3DVisualization.jsx`
2. Find `groupColors` object (around line 20)
3. Change hex color values

## Statistics

### Your Layout by Numbers

```
Total Plots: 141

By Group:
├─ Group A: 3 plots    (1% of total)
├─ Group B: 16 plots   (11% of total)
├─ Group C: 20 plots   (14% of total)
├─ Group D: 40 plots   (28% of total) ← Largest
├─ Group E: 11 plots   (8% of total)
├─ Group F: 19 plots   (13% of total)
└─ Group G: 22 plots   (16% of total) ← Premium

By Status:
├─ Available: 131 plots (93%)
├─ Reserved:  7 plots  (5%)
└─ Sold:      3 plots  (2%)

By Price Range:
├─ ₹24L (Group B):     16 plots
├─ ₹28L (Group C):     20 plots
├─ ₹35L (Group D):     40 plots
├─ ₹32L (Group E):     11 plots
├─ ₹38L (Group F):     19 plots
└─ ₹45L (Group G):     22 plots ← Premium

River View: Group G (22 premium plots)
```

## What You'll See in 3D

```
                          NORTH
                            ↑
                  GROUP D (SALMON)
                  40 large plots
                            
    GROUP B        GROUP C        GROUP E/F      GROUP G
    (BLUE)        (GREEN)        (PLUM/KHAKI)   (PINK)★
    16 plots      20 plots        11+19 plots    22 RIVER
                                                 FACING
                            
                     KALU RIVER →
                            
                      SOUTH
                            ↓

★ = Premium Location (Group G faces river)
```

## Troubleshooting

### "Upload failed - Column 'group' doesn't exist"
**Fix**: The SQL schema has been updated. Run `supabase_setup.sql` again.

### "Plots not showing in 3D"
**Fix**: 
- Refresh browser (Ctrl+F5 or Cmd+Shift+R)
- Check Supabase - verify 141 plots are there
- Check browser console for errors (F12)

### "Can only see some groups"
**Fix**: 
- Check Supabase table - all groups should have data
- Verify group column has A-G values
- Clear browser cache

### "3D rendering is slow"
**Fix**:
- This is normal with 141 plots
- Reduce zoom level
- Try a different browser
- Check GPU acceleration is enabled

### "Want to update plot prices?"
**Fix**:
1. Edit CSV file
2. Delete plots from Supabase
3. Re-import updated CSV
4. Refresh website

## Next Steps

✅ **Done**:
1. ✅ Extracted all 141 plots from your 2D layout
2. ✅ Created CSV with actual plot data
3. ✅ Set up 3D visualization
4. ✅ Added group filtering (A-G)

⬜ **To Do**:
1. Upload CSV to Supabase (5 min)
2. Run dev server (1 min)
3. View 3D layout (instant!)
4. Test all features
5. Deploy to production (optional)

## Deploy to Production

When you're happy with the 3D layout:

```bash
npm run build
npm run preview
```

Then deploy using:
- **Vercel**: `vercel`
- **Netlify**: `netlify deploy --prod --dir=dist`
- **Your server**: Upload `dist/` folder

## Files Overview

| File | Purpose |
|------|---------|
| `nisargavan_actual_plots.csv` | Your 141 plots data |
| `supabase_setup.sql` | Database schema (already updated) |
| `CONVERT_2D_TO_3D.md` | How to convert 2D to 3D |
| `2D_TO_3D_MAPPING.md` | Visual mapping guide |

---

**Ready to see your 3D layout?** 

1. Upload CSV to Supabase (2 min)
2. Run `npm run dev`
3. Click "Explore Plots"
4. View all 141 plots in interactive 3D!

**The 3D layout will show your entire NISARGAVAN project with all plots, groups, and the Kalu River!** 🚀
