-- NISARGAVAN Database Setup Script
-- Copy and paste this into your Supabase SQL Editor to create all tables

-- Create Projects Table
CREATE TABLE IF NOT EXISTS projects (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  location TEXT,
  total_plots INTEGER DEFAULT 0,
  status TEXT DEFAULT 'Active',
  created_at TIMESTAMP DEFAULT NOW()
);

-- Create Plots Table
CREATE TABLE IF NOT EXISTS plots (
  id TEXT PRIMARY KEY,
  project_id TEXT REFERENCES projects(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  "group" TEXT NOT NULL,
  size TEXT,
  price INTEGER,
  status TEXT DEFAULT 'Available',
  location TEXT,
  description TEXT,
  width FLOAT,
  length FLOAT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Create Amenities Table
CREATE TABLE IF NOT EXISTS amenities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  plot_id TEXT REFERENCES plots(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Create Nearby Locations Table
CREATE TABLE IF NOT EXISTS nearby_locations (
  id TEXT PRIMARY KEY,
  project_id TEXT REFERENCES projects(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  type TEXT,
  distance TEXT,
  description TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Insert Sample Project
INSERT INTO projects (id, name, description, location, total_plots, status)
VALUES (
  'nisargavan',
  'NISARGAVAN',
  'Premium residential plots near Kalu River with modern amenities',
  'Sangam, Taluka-Murbad, Dist. Thane',
  150,
  'Active'
)
ON CONFLICT (id) DO NOTHING;

-- Insert Sample Plots - Group A
INSERT INTO plots (id, project_id, name, "group", size, price, status, location, width, length, description)
VALUES
('A1', 'nisargavan', 'A1', 'A', '1200 sqft', 2500000, 'Available', 'North Section', 20, 30, 'North-facing plot with road access'),
('A2', 'nisargavan', 'A2', 'A', '1200 sqft', 2500000, 'Reserved', 'North Section', 20, 30, ''),
('A3', 'nisargavan', 'A3', 'A', '1200 sqft', 2500000, 'Available', 'North Section', 20, 30, ''),
('A4', 'nisargavan', 'A4', 'A', '1200 sqft', 2500000, 'Available', 'North Section', 20, 30, '')
ON CONFLICT (id) DO NOTHING;

-- Insert Sample Plots - Group B
INSERT INTO plots (id, project_id, name, "group", size, price, status, location, width, length, description)
VALUES
('B1', 'nisargavan', 'B1', 'B', '1500 sqft', 3000000, 'Available', 'Central Section', 25, 30, ''),
('B2', 'nisargavan', 'B2', 'B', '1500 sqft', 3000000, 'Available', 'Central Section', 25, 30, ''),
('B3', 'nisargavan', 'B3', 'B', '1500 sqft', 3000000, 'Sold', 'Central Section', 25, 30, ''),
('B4', 'nisargavan', 'B4', 'B', '1500 sqft', 3000000, 'Available', 'Central Section', 25, 30, '')
ON CONFLICT (id) DO NOTHING;

-- Insert Sample Plots - Group C
INSERT INTO plots (id, project_id, name, "group", size, price, status, location, width, length, description)
VALUES
('C1', 'nisargavan', 'C1', 'C', '1800 sqft', 3500000, 'Sold', 'Central Section', 30, 35, ''),
('C2', 'nisargavan', 'C2', 'C', '1800 sqft', 3500000, 'Available', 'Central Section', 30, 35, ''),
('C3', 'nisargavan', 'C3', 'C', '1800 sqft', 3500000, 'Available', 'Central Section', 30, 35, '')
ON CONFLICT (id) DO NOTHING;

-- Insert Sample Plots - Group D
INSERT INTO plots (id, project_id, name, "group", size, price, status, location, width, length, description)
VALUES
('D1', 'nisargavan', 'D1', 'D', '2000 sqft', 4000000, 'Available', 'South Section', 32, 40, ''),
('D2', 'nisargavan', 'D2', 'D', '2000 sqft', 4000000, 'Available', 'South Section', 32, 40, ''),
('D3', 'nisargavan', 'D3', 'D', '2000 sqft', 4000000, 'Reserved', 'South Section', 32, 40, '')
ON CONFLICT (id) DO NOTHING;

-- Insert Sample Plots - Group E
INSERT INTO plots (id, project_id, name, "group", size, price, status, location, width, length, description)
VALUES
('E1', 'nisargavan', 'E1', 'E', '1200 sqft', 2800000, 'Available', 'East Section', 20, 30, ''),
('E2', 'nisargavan', 'E2', 'E', '1200 sqft', 2800000, 'Available', 'East Section', 20, 30, ''),
('E3', 'nisargavan', 'E3', 'E', '1200 sqft', 2800000, 'Available', 'East Section', 20, 30, '')
ON CONFLICT (id) DO NOTHING;

-- Insert Sample Plots - Group F
INSERT INTO plots (id, project_id, name, "group", size, price, status, location, width, length, description)
VALUES
('F1', 'nisargavan', 'F1', 'F', '1600 sqft', 3200000, 'Available', 'West Section', 28, 35, ''),
('F2', 'nisargavan', 'F2', 'F', '1600 sqft', 3200000, 'Available', 'West Section', 28, 35, ''),
('F3', 'nisargavan', 'F3', 'F', '1600 sqft', 3200000, 'Sold', 'West Section', 28, 35, '')
ON CONFLICT (id) DO NOTHING;

-- Insert Sample Plots - Group G
INSERT INTO plots (id, project_id, name, "group", size, price, status, location, width, length, description)
VALUES
('G1', 'nisargavan', 'G1', 'G', '2200 sqft', 4500000, 'Reserved', 'River View Section', 35, 42, 'Premium river-facing plot'),
('G2', 'nisargavan', 'G2', 'G', '2200 sqft', 4500000, 'Available', 'River View Section', 35, 42, ''),
('G3', 'nisargavan', 'G3', 'G', '2200 sqft', 4500000, 'Available', 'River View Section', 35, 42, '')
ON CONFLICT (id) DO NOTHING;

-- Insert Nearby Locations
INSERT INTO nearby_locations (id, project_id, name, type, distance, description)
VALUES
('hospital', 'nisargavan', 'Murbad Civil Hospital', 'Hospital', '5 km', 'Primary health care facility'),
('school', 'nisargavan', 'Sangam Primary School', 'School', '2 km', 'Government school'),
('market', 'nisargavan', 'Murbad Market', 'Shopping', '8 km', 'Local shopping center'),
('river', 'nisargavan', 'Kalu River', 'Natural', 'Adjacent', 'Scenic river view'),
('highway', 'nisargavan', 'National Highway 16', 'Transportation', '15 km', 'Major highway access'),
('college', 'nisargavan', 'Taluka College', 'Education', '10 km', 'Higher education facility'),
('temple', 'nisargavan', 'Ancient Temple', 'Religious', '3 km', 'Historical religious site')
ON CONFLICT (id) DO NOTHING;

-- Add some sample amenities
INSERT INTO amenities (plot_id, name)
VALUES
('A1', 'Gated Community'),
('A1', 'Water Supply'),
('A1', 'Electricity'),
('B1', 'Road Access'),
('B1', 'Community Hall'),
('G1', 'River View'),
('G1', 'Premium Location')
ON CONFLICT DO NOTHING;

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_plots_project_id ON plots(project_id);
CREATE INDEX IF NOT EXISTS idx_plots_group ON plots("group");
CREATE INDEX IF NOT EXISTS idx_plots_status ON plots(status);
CREATE INDEX IF NOT EXISTS idx_amenities_plot_id ON amenities(plot_id);
CREATE INDEX IF NOT EXISTS idx_nearby_locations_project_id ON nearby_locations(project_id);

-- Enable RLS (Row Level Security) - Optional but recommended
-- ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE plots ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE amenities ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE nearby_locations ENABLE ROW LEVEL SECURITY;

-- Create public read policy (optional)
-- CREATE POLICY "Allow public read" ON projects FOR SELECT USING (true);
-- CREATE POLICY "Allow public read" ON plots FOR SELECT USING (true);
-- CREATE POLICY "Allow public read" ON amenities FOR SELECT USING (true);
-- CREATE POLICY "Allow public read" ON nearby_locations FOR SELECT USING (true);
