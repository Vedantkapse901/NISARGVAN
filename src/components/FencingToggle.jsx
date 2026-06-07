import React, { useState } from 'react'
import './FencingToggle.css'

function FencingToggle({ plot, onToggleFencing }) {
  const [isFenced, setIsFenced] = useState(plot?.fenced || false)
  const [loading, setLoading] = useState(false)

  const handleToggle = async () => {
    setLoading(true)
    try {
      // Update fencing status in Supabase
      const response = await fetch('/api/plots/update-fencing', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          plotId: plot.id,
          fenced: !isFenced
        })
      })

      if (response.ok) {
        setIsFenced(!isFenced)
        onToggleFencing?.(plot.id, !isFenced)
      }
    } catch (error) {
      console.error('Error updating fencing:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fencing-toggle">
      <label className="toggle-switch">
        <input
          type="checkbox"
          checked={isFenced}
          onChange={handleToggle}
          disabled={loading}
        />
        <span className="slider"></span>
      </label>
      <span className="toggle-label">
        {isFenced ? '🔒 Fenced' : '⬜ Not Fenced'}
      </span>
    </div>
  )
}

export default FencingToggle
