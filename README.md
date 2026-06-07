# NISARGAVAN - 3D Property Visualization Website

A modern React + Vite website for NISARGAVAN property project featuring interactive 3D plot visualization with Supabase backend.

## Features

- 🏢 **3D Plot Visualization** - Interactive Three.js powered 3D layout
- 🎨 **Group Filtering** - Filter plots by groups (A-G)
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile
- 🗺️ **Multi-Project Support** - Easily add multiple projects
- 📊 **Detailed Plot Information** - Price, size, location, amenities
- 🔍 **Interactive UI** - Click plots to view detailed information

## Tech Stack

- **Frontend**: React 18 + Vite
- **3D Graphics**: Three.js
- **Backend**: Supabase (PostgreSQL)
- **Styling**: CSS3
- **Routing**: React Router v6

## Project Structure

```
nisargavan-website/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Navbar.css
│   │   ├── Footer.jsx
│   │   ├── Footer.css
│   │   ├── Plot3DVisualization.jsx
│   │   ├── Plot3DVisualization.css
│   │   ├── PlotDetails.jsx
│   │   └── PlotDetails.css
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── HomePage.css
│   │   ├── ProjectsPage.jsx
│   │   ├── ProjectsPage.css
│   │   ├── PlotVisualization.jsx
│   │   └── PlotVisualization.css
│   ├── utils/
│   │   └── supabaseClient.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── vite.config.js
├── package.json
└── .env.example
```

## Setup Instructions

### 1. Prerequisites

- Node.js 16+ and npm/yarn
- Supabase account and project

### 2. Installation

```bash
# Clone the repository
cd nisargavan-website

# Install dependencies
npm install

# Create .env file from example
cp .env.example .env
```

### 3. Configure Supabase

Update `.env` with your Supabase credentials:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Set Up Database

Create the following tables in Supabase:

**projects** table:
```sql
CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  location TEXT,
  total_plots INTEGER,
  status TEXT DEFAULT 'Active',
  created_at TIMESTAMP DEFAULT NOW()
);
```

**plots** table:
```sql
CREATE TABLE plots (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID REFERENCES projects(id),
  name TEXT NOT NULL,
  group CHAR(1) NOT NULL,
  size TEXT,
  price INTEGER,
  status TEXT DEFAULT 'Available',
  location TEXT,
  description TEXT,
  width FLOAT,
  length FLOAT,
  created_at TIMESTAMP DEFAULT NOW()
);
```

**amenities** table:
```sql
CREATE TABLE amenities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  plot_id UUID REFERENCES plots(id),
  name TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);
```

**nearby_locations** table:
```sql
CREATE TABLE nearby_locations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID REFERENCES projects(id),
  name TEXT NOT NULL,
  type TEXT,
  distance TEXT,
  description TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### 5. Run Development Server

```bash
npm run dev
```

The website will open at `http://localhost:3000`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 3D Visualization Features

### Group Filtering
- Click on group buttons (A-G) to filter plots
- View all plots or specific group
- Real-time filtering in 3D view

### Plot Interaction
- Click on any plot in the 3D view to see details
- View price, size, location, and amenities
- Schedule visits or make inquiries

### Color Coding
- Each group has a unique color for easy identification
- Hover effects for better UX

## Database Schema

### Projects
- Stores multiple property projects
- Each project can have multiple plots

### Plots
- Individual plot information
- Grouped by letters (A-G)
- Status tracking (Available, Reserved, Sold)

### Amenities
- Linked to plots
- List of features/amenities for each plot

### Nearby Locations
- Schools, hospitals, markets, etc.
- Distance and type information

## Customization

### Colors
Modify color variables in `src/index.css`:
```css
:root {
  --primary-color: #2c3e50;
  --secondary-color: #27ae60;
  --accent-color: #e74c3c;
}
```

### Styling
Each component has dedicated CSS files for easy customization.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Optimized Three.js rendering
- Lazy loading of components
- Responsive image handling
- Efficient database queries

## Future Enhancements

- 🎥 Virtual tours
- 📸 Photo gallery with 360° views
- 💬 Live chat support
- 📅 Booking system
- 📱 Mobile app version
- 🗺️ Google Maps integration

## License

Proprietary - NISARGAVAN

## Support

For support or inquiries, contact: info@nisargavan.com

## Contributing

Currently not open for external contributions.
