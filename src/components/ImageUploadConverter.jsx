import React, { useState } from 'react'
import './ImageUploadConverter.css'

function ImageUploadConverter({ onSuccess }) {
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [extractedData, setExtractedData] = useState(null)

  const handleFileSelect = (e) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) {
      setFile(selectedFile)

      // Preview
      const reader = new FileReader()
      reader.onload = (event) => {
        setPreview(event.target?.result)
      }
      reader.readAsDataURL(selectedFile)
      setMessage('')
    }
  }

  const handleConvert = async () => {
    if (!file) {
      setMessage('❌ Please select an image')
      return
    }

    setLoading(true)
    setMessage('🔄 Processing image...')

    try {
      const formData = new FormData()
      formData.append('image', file)

      const response = await fetch('/api/convert-image-to-3d', {
        method: 'POST',
        body: formData
      })

      if (response.ok) {
        const data = await response.json()
        setExtractedData(data)
        setMessage(`✅ Extracted ${data.plots?.length || 0} plots from image`)

        // Auto-upload to Supabase if requested
        if (data.plots?.length > 0) {
          uploadToSupabase(data.plots)
        }
      } else {
        setMessage('❌ Image processing failed. Using manual conversion.')
        // Show manual entry form
      }
    } catch (error) {
      console.error('Error converting image:', error)
      setMessage('❌ Error processing image. Try uploading CSV instead.')
    } finally {
      setLoading(false)
    }
  }

  const uploadToSupabase = async (plots) => {
    try {
      const response = await fetch('/api/plots/batch-upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plots })
      })

      if (response.ok) {
        setMessage('✅ All plots uploaded to database!')
        onSuccess?.()
      }
    } catch (error) {
      console.error('Error uploading plots:', error)
    }
  }

  return (
    <div className="image-upload-converter">
      <div className="upload-section">
        <h3>📤 Upload Plot Layout Image</h3>
        <p>Supported formats: JPG, PNG</p>

        <div className="upload-area">
          <input
            type="file"
            accept="image/*"
            onChange={handleFileSelect}
            disabled={loading}
            className="file-input"
          />

          <div className="upload-placeholder">
            <p>📷 Click or drag your 2D layout image here</p>
            <p className="small-text">The system will automatically extract plot information</p>
          </div>
        </div>

        {message && <div className="upload-message">{message}</div>}
      </div>

      {/* Preview */}
      {preview && (
        <div className="preview-section">
          <h3>🖼️ Image Preview</h3>
          <img src={preview} alt="Layout preview" className="preview-image" />

          <button
            className="btn-convert"
            onClick={handleConvert}
            disabled={loading}
          >
            {loading ? '⏳ Processing...' : '🔄 Convert to 3D'}
          </button>
        </div>
      )}

      {/* Extracted Data */}
      {extractedData && (
        <div className="extracted-data-section">
          <h3>✅ Extracted Data</h3>

          <div className="data-summary">
            <div className="data-item">
              <span>Total Plots:</span>
              <strong>{extractedData.plots?.length || 0}</strong>
            </div>
            <div className="data-item">
              <span>Groups Found:</span>
              <strong>{extractedData.groups?.join(', ') || 'N/A'}</strong>
            </div>
            <div className="data-item">
              <span>Processing Status:</span>
              <strong style={{ color: '#27ae60' }}>✅ Complete</strong>
            </div>
          </div>

          {/* Data Table */}
          {extractedData.plots && extractedData.plots.length > 0 && (
            <div className="extracted-table">
              <table>
                <thead>
                  <tr>
                    <th>Plot</th>
                    <th>Group</th>
                    <th>Size</th>
                    <th>Position</th>
                  </tr>
                </thead>
                <tbody>
                  {extractedData.plots.slice(0, 20).map((plot, idx) => (
                    <tr key={idx}>
                      <td>{plot.name}</td>
                      <td>{plot.group}</td>
                      <td>{plot.size || 'Standard'}</td>
                      <td>{plot.position || 'Auto'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {extractedData.plots.length > 20 && (
                <p className="more-data">
                  ... and {extractedData.plots.length - 20} more plots
                </p>
              )}
            </div>
          )}

          <button className="btn-complete" onClick={onSuccess}>
            ✅ Complete Upload
          </button>
        </div>
      )}

      {/* Manual Upload Option */}
      <div className="manual-section">
        <h3>📋 Or Upload CSV Manually</h3>
        <p>If image processing doesn't work, you can upload a CSV file</p>
        <input type="file" accept=".csv" className="csv-input" />
        <button className="btn-csv-upload">Upload CSV</button>
      </div>

      {/* Info Box */}
      <div className="info-box">
        <h4>ℹ️ How It Works</h4>
        <ol>
          <li>Upload your 2D plot layout image (JPG/PNG)</li>
          <li>System analyzes the image using OCR & AI</li>
          <li>Automatically extracts plot names, groups, positions</li>
          <li>Generates 3D coordinates and dimensions</li>
          <li>Uploads all data to Supabase instantly</li>
          <li>3D visualization updates automatically</li>
        </ol>

        <h4>📌 Requirements</h4>
        <ul>
          <li>Clear, high-quality image</li>
          <li>Plot names visible (A1, B15, G22, etc.)</li>
          <li>Group labels clearly marked</li>
          <li>Proper lighting and contrast</li>
        </ul>
      </div>
    </div>
  )
}

export default ImageUploadConverter
