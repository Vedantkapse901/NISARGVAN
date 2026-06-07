import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Missing Supabase credentials. Please set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env')
}

export const supabase = createClient(supabaseUrl || '', supabaseAnonKey || '')

// Database helper functions
export const dbHelpers = {
  // Projects
  async getProjects() {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
    return { data, error }
  },

  async getProject(id) {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .eq('id', id)
      .single()
    return { data, error }
  },

  // Plots
  async getPlots(projectId) {
    const { data, error } = await supabase
      .from('plots')
      .select('*')
    return { data, error }
  },

  async getPlotsByGroup(projectId, group) {
    const { data, error } = await supabase
      .from('plots')
      .select('*')
      .eq('project_id', projectId)
      .eq('group', group)
    return { data, error }
  },

  async getPlot(id) {
    const { data, error } = await supabase
      .from('plots')
      .select('*, amenities(*), images(*)')
      .eq('id', id)
      .single()
    return { data, error }
  },

  // Locations
  async getNearbyLocations(projectId) {
    const { data, error } = await supabase
      .from('nearby_locations')
      .select('*')
      .eq('project_id', projectId)
    return { data, error }
  },
}
