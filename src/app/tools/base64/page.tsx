'use client'
import { useState } from 'react'

export default function Base64Tool() {
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [mode, setMode] = useState<'encode' | 'decode'>('encode')

  const convert = () => {
    try {
      if (mode === 'encode') {
        setOutput(btoa(input))
      } else {
        setOutput(atob(input))
      }
    } catch (e) {
      setOutput('输入格式错误')
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Base64编码</h1>

      <div className="flex gap-4 mb-6">
        <button
          onClick={() => { setMode('encode'); setOutput(''); }}
          className={`px-6 py-2 rounded-lg ${mode === 'encode' ? 'bg-primary-600 text-white' : 'bg-gray-200'}`}
        >
          编码
        </button>
        <button
          onClick={() => { setMode('decode'); setOutput(''); }}
          className={`px-6 py-2 rounded-lg ${mode === 'decode' ? 'bg-primary-600 text-white' : 'bg-gray-200'}`}
        >
          解码
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <div className="flex justify-between mb-2">
            <label className="font-medium">{mode === 'encode' ? '原文' : 'Base64'}</label>
            <button onClick={() => setInput('')} className="text-sm text-red-600">清空</button>
          </div>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full h-64 p-4 border border-gray-300 rounded-lg font-mono text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            placeholder={mode === 'encode' ? '输入要编码的文本...' : '输入Base64字符串...'}
          />
        </div>

        <div>
          <div className="flex justify-between mb-2">
            <label className="font-medium">{mode === 'encode' ? 'Base64' : '原文'}</label>
            <button onClick={() => navigator.clipboard.writeText(output)} className="text-sm text-primary-600">复制</button>
          </div>
          <textarea
            value={output}
            readOnly
            className="w-full h-64 p-4 border border-gray-300 rounded-lg font-mono text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary-500"
            placeholder="结果..."
          />
        </div>
      </div>

      <button onClick={convert} className="mt-6 px-8 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition">
        转换
      </button>
    </div>
  )
}
