// Sample data for NISARGAVAN project
// This data structure matches your 2D layout plan

export const NISARGAVAN_PROJECT = {
  id: 'nisargavan',
  name: 'NISARGAVAN',
  description: 'Premium residential plots near Kalu River, Sangam, Taluka-Murbad, Dist. Thane',
  location: 'Sangam, Taluka-Murbad, Dist. Thane',
  total_plots: 150,
  status: 'Active'
}

// Plot data extracted from your 2D layout
// Format: { id, name, group, size, price, status, location, width, length }
export const NISARGAVAN_PLOTS = [
  // Group A - Example plots (REPLACE WITH YOUR ACTUAL DATA)
  {
    id: 'A1',
    name: 'A1',
    group: 'A',
    size: '1200 sqft',
    price: 2500000,
    status: 'Available',
    location: 'North Section',
    width: 20,
    length: 30,
    description: 'North-facing plot with road access'
  },
  {
    id: 'A2',
    name: 'A2',
    group: 'A',
    size: '1200 sqft',
    price: 2500000,
    status: 'Reserved',
    location: 'North Section',
    width: 20,
    length: 30
  },
  {
    id: 'A3',
    name: 'A3',
    group: 'A',
    size: '1200 sqft',
    price: 2500000,
    status: 'Available',
    location: 'North Section',
    width: 20,
    length: 30
  },
  {
    id: 'A4',
    name: 'A4',
    group: 'A',
    size: '1200 sqft',
    price: 2500000,
    status: 'Available',
    location: 'North Section',
    width: 20,
    length: 30
  },

  // Group B - Example plots
  {
    id: 'B1',
    name: 'B1',
    group: 'B',
    size: '1500 sqft',
    price: 3000000,
    status: 'Available',
    location: 'Central Section',
    width: 25,
    length: 30
  },
  {
    id: 'B2',
    name: 'B2',
    group: 'B',
    size: '1500 sqft',
    price: 3000000,
    status: 'Available',
    location: 'Central Section',
    width: 25,
    length: 30
  },

  // Group C - Example plots
  {
    id: 'C1',
    name: 'C1',
    group: 'C',
    size: '1800 sqft',
    price: 3500000,
    status: 'Sold',
    location: 'Central Section',
    width: 30,
    length: 35
  },
  {
    id: 'C2',
    name: 'C2',
    group: 'C',
    size: '1800 sqft',
    price: 3500000,
    status: 'Available',
    location: 'Central Section',
    width: 30,
    length: 35
  },

  // Group D - Example plots
  {
    id: 'D1',
    name: 'D1',
    group: 'D',
    size: '2000 sqft',
    price: 4000000,
    status: 'Available',
    location: 'South Section',
    width: 32,
    length: 40
  },

  // Group E - Example plots
  {
    id: 'E1',
    name: 'E1',
    group: 'E',
    size: '1200 sqft',
    price: 2800000,
    status: 'Available',
    location: 'East Section',
    width: 20,
    length: 30
  },

  // Group F - Example plots
  {
    id: 'F1',
    name: 'F1',
    group: 'F',
    size: '1600 sqft',
    price: 3200000,
    status: 'Available',
    location: 'West Section',
    width: 28,
    length: 35
  },

  // Group G - Example plots
  {
    id: 'G1',
    name: 'G1',
    group: 'G',
    size: '2200 sqft',
    price: 4500000,
    status: 'Reserved',
    location: 'River View Section',
    width: 35,
    length: 42
  }
]

// Nearby locations and amenities
export const NEARBY_LOCATIONS = [
  {
    id: 'hospital',
    name: 'Murbad Civil Hospital',
    type: 'Hospital',
    distance: '5 km',
    description: 'Primary health care facility'
  },
  {
    id: 'school',
    name: 'Sangam Primary School',
    type: 'School',
    distance: '2 km',
    description: 'Government school'
  },
  {
    id: 'market',
    name: 'Murbad Market',
    type: 'Shopping',
    distance: '8 km',
    description: 'Local shopping center'
  },
  {
    id: 'river',
    name: 'Kalu River',
    type: 'Natural',
    distance: 'Adjacent',
    description: 'Scenic river view'
  },
  {
    id: 'highway',
    name: 'National Highway 16',
    type: 'Transportation',
    distance: '15 km',
    description: 'Major highway access'
  }
]

// CSV Template for importing your actual data
// Copy this format and fill with your data, then use a CSV parser
export const CSV_TEMPLATE = `
id,name,group,size,price,status,location,width,length,description
A1,A1,A,1200 sqft,2500000,Available,North Section,20,30,North-facing plot with road access
A2,A2,A,1200 sqft,2500000,Reserved,North Section,20,30,
...
`

// Function to convert CSV to plot array
export function parsePlotDataFromCSV(csvContent) {
  const lines = csvContent.trim().split('\n')
  const headers = lines[0].split(',').map(h => h.trim())

  return lines.slice(1).map(line => {
    const values = line.split(',').map(v => v.trim())
    const plot = {}

    headers.forEach((header, index) => {
      if (header === 'price' || header === 'width' || header === 'length') {
        plot[header] = parseFloat(values[index]) || 0
      } else {
        plot[header] = values[index] || ''
      }
    })

    return plot
  })
}

// Function to calculate plot position in grid (for 3D visualization)
export function calculatePlotPosition(index, groupIndex) {
  const plotsPerRow = 5
  const groupSpacing = 50

  const x = (index % plotsPerRow) * 8 - 16
  const z = Math.floor(index / plotsPerRow) * 8 - 16 + (groupIndex * groupSpacing)

  return { x, z }
}
