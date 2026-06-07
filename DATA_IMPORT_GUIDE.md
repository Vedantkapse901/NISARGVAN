# NISARGAVAN - Data Import & Setup Guide

This guide explains how to integrate your actual NISARGAVAN plot data from the 2D layout into the 3D visualization system.

## Overview

Your 2D layout plan shows:
- **Location**: Sangam, Taluka-Murbad, Dist. Thane
- **River**: Kalu River (on the eastern side)
- **Groups**: A, B, C, D, E, F, G
- **Total Plots**: Multiple plots in each group

This guide will help you convert the 2D layout data into 3D coordinates.

## Step 1: Extract Plot Information from 2D Layout

From your layout image, identify:

1. **Group Letter** (A, B, C, D, E, F, G)
2. **Plot Number** (e.g., A1, A2, B1, etc.)
3. **Position** (Row, Column on the layout)
4. **Dimensions** (Width × Length in feet)
5. **Status** (Available, Reserved, Sold)
6. **Price** (if available)

### Example from Layout:
```
Group A: A1, A2, A3, A4 (North-West corner)
Group B: B1, B2, B3... (Central area)
Group C: C1, C2, C3... (Central area)
...
```

## Step 2: Prepare Your Data

### Option A: CSV File

Create a CSV file with the following columns:

```csv
id,name,group,size,price,status,location,width,length,description
A1,A1,A,1200 sqft,2500000,Available,North-West,20,30,North-facing plot
A2,A2,A,1200 sqft,2500000,Reserved,North-West,20,30,
A3,A3,A,1200 sqft,2500000,Available,North-West,20,30,
B1,B1,B,1500 sqft,3000000,Available,Central,25,30,
...
```

### Option B: JSON Format

```json
{
  "plots": [
    {
      "id": "A1",
      "name": "A1",
      "group": "A",
      "size": "1200 sqft",
      "price": 2500000,
      "status": "Available",
      "location": "North-West",
      "width": 20,
      "length": 30
    },
    ...
  ]
}
```

## Step 3: Map 2D Layout to 3D Coordinates

The 2D layout grid is converted to 3D using a coordinate system:

### Coordinate System
```
X-axis: Left to Right (East-West)
Y-axis: Up (Height in 3D)
Z-axis: Front to Back (North-South)

River position: X = 45, Z = 0 to 100
```

### Grouping Strategy

Each group occupies a specific area in the 3D space:

```
Group A: X range 0-20, Z range 0-30
Group B: X range 20-40, Z range 0-30
Group C: X range 0-20, Z range 30-60
Group D: X range 20-40, Z range 30-60
Group E: X range 40-60, Z range 0-30
Group F: X range 40-60, Z range 30-60
Group G: X range 0-20, Z range 60-90 (River View)
```

### Example Conversion

**2D Layout Position:**
- Group: A
- Position: Row 1, Column 2
- Size: 20×30 ft

**3D Coordinates:**
- X: 10 (based on column position)
- Y: 1 (height of plot)
- Z: 10 (based on row position)
- Width: 20
- Length: 30

## Step 4: Update Your Data Files

### Update `src/utils/sampleData.js`

Replace the sample plots with your actual data:

```javascript
export const NISARGAVAN_PLOTS = [
  {
    id: 'A1',
    name: 'A1',
    group: 'A',
    size: '1200 sqft',
    price: 2500000,
    status: 'Available',
    location: 'North-West Section',
    width: 20,
    length: 30,
    description: 'North-facing plot near entrance'
  },
  // ... more plots
]
```

## Step 5: Import Data into Supabase

### Using Supabase Dashboard

1. Go to Supabase Dashboard
2. Navigate to SQL Editor
3. Create tables using the schema provided in README.md
4. Use the Insert button to add data from your CSV/JSON

### Using API (Programmatic)

```javascript
import { supabase } from './supabaseClient'

async function importPlots(plotsArray) {
  const { data, error } = await supabase
    .from('plots')
    .insert(plotsArray)

  if (error) console.error('Import error:', error)
  else console.log('Imported successfully:', data)
}
```

## Step 6: Configure Backend URLs

Update your `.env` file:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

## Step 7: Test the 3D Visualization

1. Run the development server:
   ```bash
   npm run dev
   ```

2. Navigate to `/project/nisargavan`

3. Test features:
   - Click on different plots
   - Filter by group (A-G)
   - Verify plot information displays correctly

## 3D Visualization Tips

### Optimizing Plot Display

- **Plot Size**: Width and Length should be realistic (in feet)
- **Spacing**: Plots are automatically spaced in the grid
- **Colors**: Each group has a unique color for easy identification

### Camera Controls

- **Rotate**: Click and drag to rotate view
- **Zoom**: Mouse wheel to zoom
- **Pan**: Right-click and drag (or on Mac: Cmd + Click and drag)

### Performance

- Keep total plots under 500 for optimal performance
- Use reasonable plot dimensions (10-50 feet wide)

## Advanced: Custom Coordinate System

If your layout has irregular spacing or orientation:

1. Create a mapping file:
```javascript
const PLOT_COORDINATES = {
  'A1': { x: 5, z: 10 },
  'A2': { x: 15, z: 10 },
  'B1': { x: 5, z: 25 },
  // ... etc
}
```

2. Modify `Plot3DVisualization.jsx` to use these coordinates:
```javascript
const position = PLOT_COORDINATES[plot.name] || calculateDefault(plot)
plotMesh.position.set(position.x, 1, position.z)
```

## Troubleshooting

### Plots not showing in 3D?
- Check if data is loading from Supabase
- Verify coordinates are within valid range
- Check browser console for errors

### Plots overlapping?
- Adjust spacing in coordinate calculation
- Increase Z-axis separation between groups
- Verify Width/Length dimensions

### Colors not showing correctly?
- Check group letter assignment (A-G)
- Verify color mapping in `Plot3DVisualization.jsx`

### Performance issues?
- Reduce number of plots
- Lower Three.js render quality
- Check browser hardware acceleration

## Data Format Specifications

### Required Fields
- `id`: Unique identifier (e.g., "A1")
- `name`: Display name
- `group`: Group letter (A-G)
- `status`: "Available", "Reserved", or "Sold"

### Optional Fields
- `size`: Display size (e.g., "1200 sqft")
- `price`: Price in INR
- `location`: Location description
- `width`: Width in feet
- `length`: Length in feet
- `description`: Additional details
- `amenities`: Array of amenities

## Next Steps

1. ✅ Gather all plot data from your 2D layout
2. ✅ Organize data in CSV or JSON format
3. ✅ Create Supabase project and tables
4. ✅ Import data into Supabase
5. ✅ Update environment variables
6. ✅ Test the 3D visualization
7. ✅ Customize colors and styling as needed
8. ✅ Deploy to production

## Support

For questions about data integration, refer to:
- Supabase Documentation: https://supabase.com/docs
- Three.js Documentation: https://threejs.org/docs
- React Documentation: https://react.dev
