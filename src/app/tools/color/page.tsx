'use client'
import { useState, useEffect } from 'react'

export default function ColorTool() {
  const [hex, setHex] = useState('#3498db')
  const [rgb, setRgb] = useState('rgb(52, 152, 219)')
  const [hsl, setHsl] = useState('')

  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
    return result ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` : ''
  }

  const rgbToHsl = (r: number, g: number, b: number) => {
    r /= 255; g /= 255; b /= 255
    const max = Math.max(r, g, b), min = Math.min(r, g, b)
    let h = 0, s = 0, l = (max + min) / 2
    if (max !== min) {
      const d = max - min
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
      switch (max) {
        case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break
        case g: h = ((b - r) / d + 2) / 6; break
        case b: h = ((r - g) / d + 4) / 6; break
      }
    }
    return `hsl(${Math.round(h * 360)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`
  }

  const syncFromHex = (value: string) => {
    setHex(value)
    const rgbVal = hexToRgb(value)
    if (rgbVal) {
      setRgb(`rgb(${rgbVal})`)
      const [r, g, b] = rgbVal.split(',').map(Number)
      setHsl(rgbToHsl(r, g, b))
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">颜色转换</h1>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block font-medium mb-2">HEX</label>
            <input type="text" value={hex} onChange={(e) => syncFromHex(e.target.value)} className="w-full p-4 border border-gray-300 rounded-lg font-mono" />
          </div>
          <div>
            <label className="block font-medium mb-2">RGB</label>
            <input type="text" value={rgb} onChange={(e) => setRgb(e.target.value)} className="w-full p-4 border border-gray-300 rounded-lg font-mono" />
          </div>
          <div>
            <label className="block font-medium mb-2">HSL</label>
            <input type="text" value={hsl} readOnly className="w-full p-4 border border-gray-300 rounded-lg font-mono bg-gray-50" />
          </div>
        </div>
        <div className="flex items-center justify-center bg-white rounded-xl shadow-sm p-8">
          <div className="text-center">
            <div style={{ backgroundColor: hex }} className="w-40 h-40 rounded-lg mx-auto mb-4 shadow-lg"></div>
            <p className="font-mono text-lg">{hex}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
