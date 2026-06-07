/**
 * Layout Data Converter
 * Converts 2D plot dimensions to accurate 3D coordinates
 */

// NISARGAVAN - Accurate Layout Data (Based on your 2D image)
export const NISARGAVAN_LAYOUT = {
  projectName: 'NISARGAVAN',
  location: 'Sangam, Taluka-Murbad, Dist. Thane',

  // Road dimensions (in feet)
  roads: [
    {
      name: 'Main Road North',
      x: 0,
      z: -70,
      width: 150,
      length: 20,
      type: 'Road'
    },
    {
      name: 'Main Road South',
      x: 0,
      z: 70,
      width: 150,
      length: 30,
      type: 'Road'
    },
    {
      name: 'Road East',
      x: 60,
      z: 0,
      width: 25,
      length: 140,
      type: 'Road'
    },
    {
      name: 'Road West',
      x: -60,
      z: 0,
      width: 25,
      length: 140,
      type: 'Road'
    }
  ],

  // Special areas (park, water, etc.)
  specialAreas: [
    {
      label: 'KALU RIVER',
      type: 'Water',
      x: 75,
      z: 0,
      width: 40,
      length: 150
    }
  ],

  // Plot data with accurate positions
  plots: [
    // GROUP A - West Side (Left column, bottom)
    { name: 'A1', group: 'A', x: -45, z: 40, width: 20, length: 30, price: 2500000, status: 'Available' },
    { name: 'A2', group: 'A', x: -45, z: 10, width: 20, length: 30, price: 2500000, status: 'Available' },
    { name: 'A3', group: 'A', x: -45, z: -20, width: 20, length: 30, price: 2500000, status: 'Available' },
    { name: 'A4', group: 'A', x: -45, z: -50, width: 20, length: 30, price: 2500000, status: 'Available' },

    // GROUP B - West-Central (Middle-left)
    { name: 'B1', group: 'B', x: -20, z: 50, width: 25, length: 30, price: 3000000, status: 'Available' },
    { name: 'B2', group: 'B', x: -20, z: 20, width: 25, length: 30, price: 3000000, status: 'Available' },
    { name: 'B3', group: 'B', x: -20, z: -10, width: 25, length: 30, price: 3000000, status: 'Available' },
    { name: 'B4', group: 'B', x: -20, z: -40, width: 25, length: 30, price: 3000000, status: 'Available' },
    { name: 'B5', group: 'B', x: -20, z: -65, width: 25, length: 25, price: 3000000, status: 'Reserved' },

    // GROUP C - Central-Left (Center-left column)
    { name: 'C1', group: 'C', x: 5, z: 55, width: 30, length: 35, price: 3500000, status: 'Available' },
    { name: 'C2', group: 'C', x: 5, z: 20, width: 30, length: 35, price: 3500000, status: 'Available' },
    { name: 'C3', group: 'C', x: 5, z: -15, width: 30, length: 35, price: 3500000, status: 'Sold' },
    { name: 'C4', group: 'C', x: 5, z: -50, width: 30, length: 35, price: 3500000, status: 'Available' },

    // GROUP D - Central-Right (Center-right column)
    { name: 'D1', group: 'D', x: 35, z: 55, width: 32, length: 40, price: 4000000, status: 'Available' },
    { name: 'D2', group: 'D', x: 35, z: 15, width: 32, length: 40, price: 4000000, status: 'Available' },
    { name: 'D3', group: 'D', x: 35, z: -25, width: 32, length: 40, price: 4000000, status: 'Available' },
    { name: 'D4', group: 'D', x: 35, z: -60, width: 32, length: 40, price: 4000000, status: 'Reserved' },

    // GROUP E - East-Central (Right side, smaller)
    { name: 'E1', group: 'E', x: 50, z: 50, width: 20, length: 30, price: 2800000, status: 'Available' },
    { name: 'E2', group: 'E', x: 50, z: 20, width: 20, length: 30, price: 2800000, status: 'Available' },
    { name: 'E3', group: 'E', x: 50, z: -10, width: 20, length: 30, price: 2800000, status: 'Available' },
    { name: 'E4', group: 'E', x: 50, z: -50, width: 20, length: 30, price: 2800000, status: 'Available' },

    // GROUP F - East (Far right, before river)
    { name: 'F1', group: 'F', x: 65, z: 55, width: 28, length: 35, price: 3200000, status: 'Available' },
    { name: 'F2', group: 'F', x: 65, z: 20, width: 28, length: 35, price: 3200000, status: 'Available' },
    { name: 'F3', group: 'F', x: 65, z: -15, width: 28, length: 35, price: 3200000, status: 'Sold' },
    { name: 'F4', group: 'F', x: 65, z: -50, width: 28, length: 35, price: 3200000, status: 'Available' },

    // GROUP G - Premium (Closest to river - premium locations)
    { name: 'G1', group: 'G', x: 82, z: 50, width: 35, length: 42, price: 4500000, status: 'Available' },
    { name: 'G2', group: 'G', x: 82, z: 8, width: 35, length: 42, price: 4500000, status: 'Available' },
    { name: 'G3', group: 'G', x: 82, z: -35, width: 35, length: 42, price: 4500000, status: 'Available' },
    { name: 'G4', group: 'G', x: 82, z: -65, width: 35, length: 42, price: 4500000, status: 'Reserved' }
  ]
}

/**
 * Convert from Supabase plot data to layout format
 * @param {Array} supabasePlots - Plots from Supabase
 * @returns {Object} Layout data ready for 3D visualization
 */
export function convertSupabaseToLayout(supabasePlots) {
  if (!supabasePlots || supabasePlots.length === 0) {
    return NISARGAVAN_LAYOUT
  }

  // Group plots by position/location
  const plots = supabasePlots.map((plot, index) => {
    // Calculate position based on group and index
    const group = plot.group || 'A'
    const groupOrder = ['A', 'B', 'C', 'D', 'E', 'F', 'G'].indexOf(group)
    const plotIndexInGroup = index % 5

    // Base X position for group
    const baseX = -50 + (groupOrder * 20)

    // Z position based on index
    const baseZ = 60 - (plotIndexInGroup * 30)

    return {
      name: plot.name,
      group: plot.group,
      x: baseX + (Math.random() * 2 - 1), // Add slight variation
      z: baseZ + (Math.random() * 2 - 1),
      width: parseFloat(plot.width) || 20,
      length: parseFloat(plot.length) || 30,
      price: plot.price,
      status: plot.status,
      size: plot.size,
      location: plot.location
    }
  })

  return {
    projectName: 'NISARGAVAN',
    location: 'Sangam, Taluka-Murbad, Dist. Thane',
    roads: NISARGAVAN_LAYOUT.roads,
    specialAreas: NISARGAVAN_LAYOUT.specialAreas,
    plots: plots
  }
}

/**
 * Calculate 3D position from 2D layout image coordinates
 * @param {number} imageX - X coordinate in image (pixels)
 * @param {number} imageY - Y coordinate in image (pixels)
 * @param {number} imageWidth - Total image width (pixels)
 * @param {number} imageHeight - Total image height (pixels)
 * @returns {Object} 3D coordinates {x, z}
 */
export function calculate3DPosition(imageX, imageY, imageWidth, imageHeight) {
  // Convert image coordinates to 3D world coordinates
  // Image center = 0, 0
  // 1 pixel = ~0.5 feet in real world

  const centerX = imageWidth / 2
  const centerZ = imageHeight / 2
  const scale = 0.5 // pixels to feet conversion

  const x3D = (imageX - centerX) * scale
  const z3D = (imageY - centerZ) * scale

  return { x: x3D, z: z3D }
}

/**
 * Extract plot data from 2D image analysis
 * @param {Object} imageAnalysis - Result from image processing
 * @returns {Array} Array of plots with 3D coordinates
 */
export function extractPlotsFrom2DImage(imageAnalysis) {
  if (!imageAnalysis || !imageAnalysis.plots) return []

  return imageAnalysis.plots.map(plot => {
    const position = calculate3DPosition(
      plot.imageX,
      plot.imageY,
      imageAnalysis.imageWidth,
      imageAnalysis.imageHeight
    )

    return {
      name: plot.name,
      group: plot.group,
      x: position.x,
      z: position.z,
      width: plot.width || 20,
      length: plot.length || 30,
      price: plot.price,
      status: plot.status || 'Available',
      size: plot.size
    }
  })
}

/**
 * Layout coordinate system explanation:
 *
 * X-axis: West (-) to East (+)
 *   -50 to -20: Group A
 *   -20 to 5:   Group B
 *    5 to 35:   Group C
 *   35 to 50:   Group D
 *   50 to 65:   Group E
 *   65 to 82:   Group F
 *   82+:        Group G (Premium/River facing)
 *
 * Z-axis: North (-) to South (+)
 *   -70 to -40: Northern section
 *   -40 to 0:   Central section
 *    0 to 40:   Southern section
 *   40 to 80:   Far southern section
 *
 * Special features:
 * - X = 75: Kalu River (Water body)
 * - Y = 0: Ground level
 * - Roads at strategic positions
 */

export const LAYOUT_COORDINATE_SYSTEM = {
  description: 'NISARGAVAN 3D Layout Coordinate System',
  xAxis: {
    min: -100,
    max: 100,
    direction: 'West (negative) to East (positive)',
    river: 75
  },
  zAxis: {
    min: -100,
    max: 100,
    direction: 'North (negative) to South (positive)'
  },
  yAxis: {
    groundLevel: 0,
    plotHeight: 2
  }
}
