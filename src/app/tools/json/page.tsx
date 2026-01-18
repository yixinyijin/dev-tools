'use client'
import { useState } from 'react'

export default function JsonTool() {
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [error, setError] = useState('')

  const format = () => {
    try {
      const obj = JSON.parse(input)
      setOutput(JSON.stringify(obj, null, 2))
      setError('')
    } catch (e: any) {
      setError(e.message)
    }
  }

  const minify = () => {
    try {
      const obj = JSON.parse(input)
      setOutput(JSON.stringify(obj))
      setError('')
    } catch (e: any) {
      setError(e.message)
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">JSON格式化</h1>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <div className="flex justify-between mb-2">
            <label className="font-medium">输入</label>
            <button onClick={() => setInput('')} className="text-sm text-red-600">清空</button>
          </div>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full h-96 p-4 border border-gray-300 rounded-lg font-mono text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            placeholder="粘贴JSON..."
          />
        </div>

        <div>
          <div className="flex justify-between mb-2">
            <label className="font-medium">输出</label>
            <button onClick={() => navigator.clipboard.writeText(output)} className="text-sm text-primary-600">复制</button>
          </div>
          <textarea
            value={output}
            readOnly
            className="w-full h-96 p-4 border border-gray-300 rounded-lg font-mono text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary-500"
            placeholder="格式化结果..."
          />
        </div>
      </div>

      {error && <div className="mt-4 p-4 bg-red-100 text-red-700 rounded-lg">{error}</div>}

      <div className="mt-6 flex gap-4">
        <button onClick={format} className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition">
          格式化
        </button>
        <button onClick={minify} className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition">
          压缩
        </button>
      </div>
    </div>
  )
}
