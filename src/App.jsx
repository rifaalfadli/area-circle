import { useState } from 'react'
import './App.css'

function App() {
  const [radius, setRadius] = useState('')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  const handleCalculate = () => {
    const r = parseFloat(radius)
    if (!radius || isNaN(r) || r <= 0) {
      setError('Masukkan nilai jari-jari yang valid (> 0)')
      setResult(null)
      return
    }
    setError('')
    setResult({
      area: Math.PI * r * r,
      circumference: 2 * Math.PI * r,
    })
  }

  const handleReset = () => {
    setRadius('')
    setResult(null)
    setError('')
  }

  return (
    <div className="container">
      <div className="card">
        <div className="card-header">
          <div className="icon">○</div>
          <h1>Kalkulator Lingkaran</h1>
          <p>Hitung luas dan keliling lingkaran</p>
        </div>

        <div className="input-group">
          <label htmlFor="radius">Jari-jari (r)</label>
          <div className="input-wrapper">
            <input
              id="radius"
              type="number"
              placeholder="Masukkan jari-jari..."
              value={radius}
              onChange={(e) => setRadius(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleCalculate()}
              min="0"
            />
            <span className="unit">satuan</span>
          </div>
          {error && <p className="error">{error}</p>}
        </div>

        <div className="button-group">
          <button className="btn-primary" onClick={handleCalculate}>
            Hitung
          </button>
          <button className="btn-secondary" onClick={handleReset}>
            Reset
          </button>
        </div>

        {result && (
          <div className="result-section">
            <h2>Hasil Perhitungan</h2>
            <div className="result-grid">
              <div className="result-card">
                <span className="result-label">Luas (A)</span>
                <span className="result-formula">π × r²</span>
                <span className="result-value">{result.area.toFixed(4)}</span>
                <span className="result-unit">satuan²</span>
              </div>
              <div className="result-card">
                <span className="result-label">Keliling (K)</span>
                <span className="result-formula">2 × π × r</span>
                <span className="result-value">{result.circumference.toFixed(4)}</span>
                <span className="result-unit">satuan</span>
              </div>
            </div>
            <div className="formula-note">
              <span>π = {Math.PI.toFixed(8)}</span>
              <span>r = {parseFloat(radius)} satuan</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
