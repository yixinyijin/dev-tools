'use client'
import { useState } from 'react'

export default function UnitTool() {
  const [value, setValue] = useState('')
  const [from, setFrom] = useState('cm')
  const [to, setTo] = useState('inch')
  const [result, setResult] = useState('')

  const conversions: {[key: string]: {[key: string]: number}} = {
    cm: { m: 0.01, inch: 0.393701, ft: 0.0328084 },
    m: { cm: 100, inch: 39.3701, ft: 3.28084 },
    inch: { cm: 2.54, m: 0.0254, ft: 0.0833333 },
    kg: { lb: 2.20462, g: 1000 },
    lb: { kg: 0.453592, g: 453.592 },
    c: { f: 33.8, k: 273.15 },
    f: { c: -17.7778, k: 255.372 },
  }

  const convert = () => {
    const val = parseFloat(value)
    if (isNaN(val)) return
    const rate = conversions[from]?.[to]
    if (rate) {
      setResult((val * rate).toFixed(4))
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">单位换算</h1>
      <div className="bg-white rounded-xl p-8 shadow-sm">
        <div className="grid md:grid-cols-4 gap-4 mb-6">
          <div>
            <label className="block font-medium mb-2">数值</label>
            <input type="number" value={value} onChange={(e) => setValue(e.target.value)} className="w-full p-4 border border-gray-300 rounded-lg" />
          </div>
          <div>
            <label className="block font-medium mb-2">从</label>
            <select value={from} onChange={(e) => setFrom(e.target.value)} className="w-full p-4 border border-gray-300 rounded-lg">
              <option value="cm">厘米(cm)</option>
              <option value="m">米(m)</option>
              <option value="inch">英寸(in)</option>
              <option value="ft">英尺(ft)</option>
              <option value="kg">千克(kg)</option>
              <option value="lb">磅(lb)</option>
              <option value="c">摄氏度(°C)</option>
              <option value="f">华氏度(°F)</option>
            </select>
          </div>
          <div>
            <label className="block font-medium mb-2">到</label>
            <select value={to} onChange={(e) => setTo(e.target.value)} className="w-full p-4 border border-gray-300 rounded-lg">
              <option value="inch">英寸(in)</option>
              <option value="cm">厘米(cm)</option>
              <option value="m">米(m)</option>
              <option value="ft">英尺(ft)</option>
              <option value="lb">磅(lb)</option>
              <option value="kg">千克(kg)</option>
              <option value="f">华氏度(°F)</option>
              <option value="c">摄氏度(°C)</option>
            </select>
          </div>
          <div className="flex items-end">
            <button onClick={convert} className="w-full py-4 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition">转换</button>
          </div>
        </div>
        {result && <div className="text-center p-6 bg-gray-100 rounded-lg"><span className="text-2xl font-bold">{result}</span> {to}</div>}
      </div>
    </div>
  )
}
