# NISARGAVAN - 3D Layout Coordinates Reference

## Quick Reference

All coordinates for accurate 3D visualization of NISARGAVAN layout.

### Coordinate System

```
X-AXIS (West ← → East):
  -100 ──────────────────────────────────────── +100
  West    A      B      C      D      E      F     G    East
  Side                              Plots         River

Z-AXIS (North ↑ ↓ South):
  -100 ──────────────────────────────────────── +100
  North      Section 1
             Section 2
             Section 3
  South      Section 4
```

---

## All Plots with 3D Coordinates

### Group A (West Side)
```
Plot    X      Z    Width  Length  Price        Status
─────────────────────────────────────────────────────────
A1     -45    +40    20     30    ₹25L      Available
A2     -45    +10    20     30    ₹25L      Available
A3     -45    -20    20     30    ₹25L      Available
A4     -45    -50    20     30    ₹25L      Available
```

**Location**: Far west side, closest to western road
**Characteristics**: Standard plots, well-connected

### Group B (Center-West)
```
Plot    X      Z    Width  Length  Price        Status
─────────────────────────────────────────────────────────
B1     -20    +50    25     30    ₹30L      Available
B2     -20    +20    25     30    ₹30L      Available
B3     -20    -10    25     30    ₹30L      Available
B4     -20    -40    25     30    ₹30L      Available
B5     -20    -65    25     25    ₹30L      Reserved
```

**Location**: Center-west section between A and C groups
**Characteristics**: Standard-medium plots

### Group C (Center-Left)
```
Plot    X      Z    Width  Length  Price        Status
─────────────────────────────────────────────────────────
C1      5    +55    30     35    ₹35L      Available
C2      5    +20    30     35    ₹35L      Available
C3      5    -15    30     35    ₹35L      Sold
C4      5    -50    30     35    ₹35L      Available
```

**Location**: Central-left area
**Characteristics**: Medium plots, premium pricing

### Group D (Center-Right)
```
Plot    X      Z    Width  Length  Price        Status
─────────────────────────────────────────────────────────
D1     +35   +55    32     40    ₹40L      Available
D2     +35   +15    32     40    ₹40L      Available
D3     +35   -25    32     40    ₹40L      Available
D4     +35   -60    32     40    ₹40L      Reserved
```

**Location**: Central-right section
**Characteristics**: Larger plots, medium-premium

### Group E (East-Central)
```
Plot    X      Z    Width  Length  Price        Status
─────────────────────────────────────────────────────────
E1     +50   +50    20     30    ₹28L      Available
E2     +50   +20    20     30    ₹28L      Available
E3     +50   -10    20     30    ₹28L      Available
E4     +50   -50    20     30    ₹28L      Available
```

**Location**: East-central area
**Characteristics**: Standard plots, well-positioned

### Group F (East Side)
```
Plot    X      Z    Width  Length  Price        Status
─────────────────────────────────────────────────────────
F1     +65   +55    28     35    ₹32L      Available
F2     +65   +20    28     35    ₹32L      Available
F3     +65   -15    28     35    ₹32L      Sold
F4     +65   -50    28     35    ₹32L      Available
```

**Location**: East side, approaching river
**Characteristics**: Good-premium plots

### Group G (Premium - River Facing)
```
Plot    X      Z    Width  Length  Price        Status
─────────────────────────────────────────────────────────
G1     +82   +50    35     42    ₹45L      Available
G2     +82   +8     35     42    ₹45L      Available
G3     +82   -35    35     42    ₹45L      Available
G4     +82   -65    35     42    ₹45L      Reserved
```

**Location**: Far east, closest to Kalu River
**Characteristics**: Premium plots, largest, river-facing

---

## Roads

```
Road Name            X       Z     Width  Length  Direction
─────────────────────────────────────────────────────────────
Main Road North      0      -70    150    20     East-West (Top)
Main Road South      0      +70    150    30     East-West (Bottom)
Road East           +60      0     25     140    North-South (Right)
Road West           -60      0     25     140    North-South (Left)
```

---

## Special Areas

```
Feature         X      Z     Width  Length  Type
─────────────────────────────────────────────────────
KALU RIVER     +75     0     40     150    Water
```

**Description**: Water body on eastern edge
**Significance**: Premium group G plots face this river

---

## Dimension Reference

### Plot Sizes by Group

```
Group A/E: 20×30 ft  = 600 sqft
Group B:   25×30 ft  = 750 sqft
Group C:   30×35 ft  = 1050 sqft
Group D:   32×40 ft  = 1280 sqft
Group F:   28×35 ft  = 980 sqft
Group G:   35×42 ft  = 1470 sqft (Premium)
```

### Road Dimensions

```
Main roads:   150 ft wide (East-West)
             20-30 ft for vehicles (in actual implementation)

Side roads:   25 ft wide (North-South)
             For accessing individual plots
```

---

## Spatial Relationships

### Distance Between Groups (approximate)

```
A to B:  25 ft (close)
B to C:  25 ft (close)
C to D:  30 ft (medium)
D to E:  15 ft (very close)
E to F:  15 ft (very close)
F to G:  17 ft (close, premium area)
```

### North to South Distribution

```
Section 1 (Z: -70 to -40): Northern plots
└─ Includes plots: A4, B5, others at -50 to -65

Section 2 (Z: -40 to 0):   Central plots
└─ Includes plots: A3-A4, B3-B4, C3-C4, etc.

Section 3 (Z: 0 to 40):    Central-South plots
└─ Includes plots: A1-A2, B1-B2, C1-C2, etc.

Section 4 (Z: 40 to 80):   Southern plots
└─ Includes plots: A1, B1, C1, D1, etc. (top row)
```

---

## How to Update Coordinates

### If Plots Are Misaligned

1. **Check the image carefully** - Count plot positions
2. **Adjust X values**:
   - Move towards negative: Shift left (west)
   - Move towards positive: Shift right (east)
3. **Adjust Z values**:
   - Move towards negative: Shift up (north)
   - Move towards positive: Shift down (south)

### Example Adjustment

```javascript
// Original (if misaligned)
{ name: 'A1', x: -45, z: 40 }

// Shifted left (more west)
{ name: 'A1', x: -55, z: 40 }

// Shifted up (more north)
{ name: 'A1', x: -45, z: 30 }

// Both adjusted
{ name: 'A1', x: -55, z: 30 }
```

---

## Coordinate Validation Checklist

- ✅ All plots have unique (X, Z) coordinates
- ✅ Groups are properly separated (different X ranges)
- ✅ No plot coordinates overlap
- ✅ Road positions make sense (perpendicular to plot rows)
- ✅ River (special area) is on far east side
- ✅ Z-axis values create a clear north-south layout
- ✅ X-axis values create a clear west-east layout

---

## Using These Coordinates

### In Code

```javascript
import { NISARGAVAN_LAYOUT } from './layoutDataConverter'

// Access plot coordinates
NISARGAVAN_LAYOUT.plots.forEach(plot => {
  console.log(`${plot.name}: (${plot.x}, ${plot.z})`)
})

// Access road coordinates
NISARGAVAN_LAYOUT.roads.forEach(road => {
  console.log(`${road.name}: (${road.x}, ${road.z})`)
})
```

### In 3D Visualization

```javascript
<AccuratePlot3DLayout 
  layoutData={NISARGAVAN_LAYOUT}
  onPlotSelect={handlePlotSelection}
/>
// Uses all coordinates automatically!
```

---

## Summary Statistics

```
Total Plots:        28 plots
Total Groups:       7 groups (A-G)
Total Roads:        4 roads
Special Areas:      1 (Kalu River)

Layout Area:        ~300×300 ft
Approximate Size:   ~90,000 sqft total area

Plot Distribution:
├─ Group A: 4 plots
├─ Group B: 5 plots
├─ Group C: 4 plots
├─ Group D: 4 plots
├─ Group E: 4 plots
├─ Group F: 4 plots
└─ Group G: 4 plots (Premium)

Price Range:
├─ Minimum: ₹25 Lakhs (Groups A, E)
├─ Medium:  ₹30-35 Lakhs (Groups B, C)
├─ High:    ₹40 Lakhs (Group D)
└─ Premium: ₹45 Lakhs (Group G - River facing)
```

---

## Notes

- All coordinates are in feet
- Origin (0, 0) is approximately at the central intersection of roads
- Y-axis (height) not shown here (always 0 for ground level, 2 for plots)
- Coordinates can be fine-tuned based on actual surveyed measurements
- Negative values = West/North, Positive values = East/South

**Update this reference whenever plot positions change!**
