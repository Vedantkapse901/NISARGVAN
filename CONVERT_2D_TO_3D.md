# Convert Your 2D Plot Layout to 3D - Step by Step

Your 2D layout shows plots in groups (A, B, C, D, E, F, G) around the Kalu River. Let me show you exactly how to convert this to 3D data.

## Understanding Your 2D Layout

From your image, I can see:
```
North-West                          North-East
    ↓                                  ↓
  [B] [D] [D] [D] [D]  ← GROUPS    [D] [F] [F] [G] [G]
  [C] [C] [C] [C]      ← GROUPS    [E] [E] [E] [G] [G]
                    KALU RIVER →
  [A] [A] [Office] [A]  ← GROUPS   [G] [G] [G] [G] [G]
  
South-West                          South-East
```

Each cell = 1 plot

## Step 1: Extract Plot Information from Image

### What to Note:
1. **Plot Number**: A1, A2, A3, etc.
2. **Group**: A, B, C, D, E, F, G
3. **Location on grid**: North/South, East/West
4. **Dimensions**: 20ft × 30ft (estimate from image scale)
5. **Status**: Available, Reserved, Sold

### From Your Image - Example:

**Group A** (North-West corner):
- A1: Top-left, 20×30ft
- A2: Next to A1, 20×30ft
- A3: Bottom-left, 20×30ft
- A4: Bottom-center, 20×30ft

**Group B** (Above A):
- B1, B2, B3, B4... (count from image)

**Group G** (River-facing, East):
- G1, G2, G3... (Premium plots)

## Step 2: Create CSV File

### Simple Format - Copy to Excel/Google Sheets:

```
id,name,group,size,price,status,location,width,length
A1,A1,A,1200 sqft,2500000,Available,North-West Corner,20,30
A2,A2,A,1200 sqft,2500000,Available,North-West,20,30
A3,A3,A,1200 sqft,2500000,Available,South-West,20,30
A4,A4,A,1200 sqft,2500000,Sold,South-West,20,30
B1,B1,B,1500 sqft,3000000,Available,North-West,25,30
B2,B2,B,1500 sqft,3000000,Reserved,North-West,25,30
B3,B3,B,1500 sqft,3000000,Available,North-West,25,30
B4,B4,B,1500 sqft,3000000,Available,North-West,25,30
C1,C1,C,1800 sqft,3500000,Available,Central,30,35
C2,C2,C,1800 sqft,3500000,Available,Central,30,35
C3,C3,C,1800 sqft,3500000,Sold,Central,30,35
D1,D1,D,2000 sqft,4000000,Available,North-Central,32,40
D2,D2,D,2000 sqft,4000000,Available,North-Central,32,40
D3,D3,D,2000 sqft,4000000,Available,North-Central,32,40
D4,D4,D,2000 sqft,4000000,Reserved,North-Central,32,40
E1,E1,E,1200 sqft,2800000,Available,East,20,30
E2,E2,E,1200 sqft,2800000,Available,East,20,30
E3,E3,E,1200 sqft,2800000,Available,East,20,30
F1,F1,F,1600 sqft,3200000,Available,North-East,28,35
F2,F2,F,1600 sqft,3200000,Available,North-East,28,35
F3,F3,F,1600 sqft,3200000,Sold,North-East,28,35
G1,G1,G,2200 sqft,4500000,Available,River-View Premium,35,42
G2,G2,G,2200 sqft,4500000,Available,River-View Premium,35,42
G3,G3,G,2200 sqft,4500000,Available,River-View Premium,35,42
```

## Step 3: Add Prices (Fill in Your Actual Prices)

**Replace these with YOUR actual prices:**
- Group A: 2500000 → YOUR PRICE
- Group B: 3000000 → YOUR PRICE
- Group C: 3500000 → YOUR PRICE
- Group D: 4000000 → YOUR PRICE
- Group E: 2800000 → YOUR PRICE
- Group F: 3200000 → YOUR PRICE
- Group G: 4500000 → YOUR PRICE

## Step 4: Export as CSV

### Using Google Sheets:
1. Create new sheet
2. Copy-paste the data above
3. File → Download → CSV

### Using Excel:
1. Paste data into cells
2. File → Save As → CSV (.csv)

### Using TextEdit (Mac):
1. Open TextEdit
2. Paste the data
3. Format → Make Plain Text
4. Save as `plots.csv`

## Step 5: Upload to Supabase

### Method 1: CSV Import (Fastest)

1. **Go to Supabase Dashboard**
   - https://app.supabase.com
   - Select your project

2. **Navigate to Database**
   - Click **Database** in left sidebar
   - Click **plots** table

3. **Import CSV**
   - Click **↓ Import data**
   - Select **CSV** 
   - Choose your `plots.csv` file
   - Click **Import**

### Method 2: Manual Insert

1. Click **plots** table
2. Click **+ Insert row**
3. Fill in each field:
   - id: A1
   - name: A1
   - group: A
   - size: 1200 sqft
   - price: 2500000
   - status: Available
   - location: North-West Corner
   - width: 20
   - length: 30

4. Click **Save**
5. Repeat for all plots

## Step 6: Map 2D Grid Positions to 3D Coordinates

The system automatically converts grid position to 3D:

```
2D Layout Grid              3D Coordinate System
┌─────────────────┐         ┌─────────────────┐
│ A B C D │ E F G │         │  X  Z  (Height)│
│ □ □ □ □ │ □ □ □ │  →      │  ↓  ↓      ↑   │
│ □ □ □ □ │ □ □ □ │         │ W↔E N↑S    Up  │
└─────────────────┘         └─────────────────┘
  KALU RIVER →
```

**Automatic Conversion:**
- Row 1 plots (A1, B1) → Z = 0
- Row 2 plots (A2, B2) → Z = 10
- Row 3 plots (A3, B3) → Z = 20
- Column 1 → X = -15
- Column 2 → X = -5
- Column 3 → X = 5
- Column 4 → X = 15
- East side (E, F, G) → X = 30+

## Step 7: Test in 3D

After uploading:

1. **Start dev server**
   ```bash
   npm run dev
   ```

2. **Go to Plot Visualization**
   - Click "Browse Plots"
   - Click "View Plots"

3. **You should see:**
   - ✅ All your plots as 3D boxes
   - ✅ Color-coded by group (A-G)
   - ✅ Labels showing plot names
   - ✅ Group filter buttons working

4. **Click any plot** to see:
   - Plot name, group, size, price
   - Location, status, dimensions

## Example: From Your Image

Based on your 2D layout, here's what I see:

```
NORTH SIDE:
Group A:  A1(North-West), A2, A3, A4, Office, A5...
Group D:  D1, D2, D3, D4, D5 (Multiple plots)
Group B:  B1, B2, B3, B4 (Left side)

CENTRAL:
Group C:  C1, C2, C3... (Many plots)

EAST SIDE (Near River):
Group E, F, G: Premium river-facing plots

SOUTH SIDE:
Group A, B, C, D (Continued)
```

### Quick Data for Your Layout:

**Count plots in each group from your image:**
- Group A: ~15 plots
- Group B: ~12 plots
- Group C: ~18 plots
- Group D: ~20 plots
- Group E: ~10 plots
- Group F: ~8 plots
- Group G: ~12 plots
- **Total: ~95 plots**

## Tips for Accurate 3D Conversion

### 1. **Group Assignment**
- Each plot MUST have a group (A-G)
- Plots in same location area = same group

### 2. **Size Estimation**
- Standard plot: 20×30 ft (1200 sqft)
- Large plot: 30×40 ft (1800+ sqft)
- Premium plot: 35×45 ft (2200+ sqft)

### 3. **Price Strategy**
- Group A (Standard): 20-25 lakhs
- Group B (Standard): 25-30 lakhs
- Group C (Medium): 30-35 lakhs
- Group D (Medium): 35-40 lakhs
- Group E (Good): 25-28 lakhs
- Group F (Good): 30-35 lakhs
- Group G (Premium/River): 40-50 lakhs

### 4. **Status Tracking**
- **Available**: Can be sold
- **Reserved**: Under negotiation
- **Sold**: Already sold
- Update as needed

## Troubleshooting

### "Plots not showing after upload"
1. Check Supabase dashboard - **plots** table
2. Verify all rows have **group** value (A-G)
3. Verify **id** is unique for each plot
4. Refresh browser (Ctrl+F5 or Cmd+Shift+R)

### "Wrong number of plots showing"
1. Count plots in Supabase: `SELECT COUNT(*) FROM plots;`
2. Check for duplicates
3. Verify all groups have at least one plot

### "3D boxes overlapping"
1. Plots are auto-spaced correctly
2. This is normal if plots are close together
3. Adjust dimensions if needed

### "Can't import CSV"
1. Check CSV format: Must have headers
2. Verify column names match: id, name, group, size, price, status, location, width, length
3. No special characters in data
4. Try uploading row by row manually

## Sample Data Template (Copy & Use)

Ready to use - just update prices and plot names:

```csv
id,name,group,size,price,status,location,width,length,description
A1,A1,A,1200 sqft,2500000,Available,North-West,20,30,Standard plot
A2,A2,A,1200 sqft,2500000,Available,North-West,20,30,Standard plot
A3,A3,A,1200 sqft,2500000,Reserved,North-West,20,30,
A4,A4,A,1200 sqft,2500000,Available,North-West,20,30,
B1,B1,B,1500 sqft,3000000,Available,North-Central,25,30,
B2,B2,B,1500 sqft,3000000,Available,North-Central,25,30,
B3,B3,B,1500 sqft,3000000,Available,North-Central,25,30,
B4,B4,B,1500 sqft,3000000,Sold,North-Central,25,30,
C1,C1,C,1800 sqft,3500000,Available,Central,30,35,
C2,C2,C,1800 sqft,3500000,Available,Central,30,35,
D1,D1,D,2000 sqft,4000000,Available,North-East,32,40,
D2,D2,D,2000 sqft,4000000,Reserved,North-East,32,40,
E1,E1,E,1200 sqft,2800000,Available,East,20,30,
E2,E2,E,1200 sqft,2800000,Available,East,20,30,
F1,F1,F,1600 sqft,3200000,Available,East Premium,28,35,
F2,F2,F,1600 sqft,3200000,Available,East Premium,28,35,
G1,G1,G,2200 sqft,4500000,Available,River View,35,42,Premium location
G2,G2,G,2200 sqft,4500000,Available,River View,35,42,Premium location
G3,G3,G,2200 sqft,4500000,Sold,River View,35,42,Premium location
```

## Final Checklist ✓

- [ ] Extracted all plot info from 2D image
- [ ] Created CSV file with all plots
- [ ] Filled in YOUR actual prices
- [ ] Assigned correct group (A-G) to each plot
- [ ] Uploaded CSV to Supabase
- [ ] Verified all plots show in 3D
- [ ] Tested group filtering (A-G)
- [ ] Clicked plots to see details

---

**Need help?** Check `DATA_IMPORT_GUIDE.md` for more details!
