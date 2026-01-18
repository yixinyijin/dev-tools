'use client'
import { useState } from 'react'

export default function JwtTool() {
  const [token, setToken] = useState('')
  const [header, setHeader] = useState('')
  const [payload, setPayload] = useState('')

  const decode = () => {
    try {
      const parts = token.split('.')
      if (parts.length !== 3) {
        setHeader('无效的JWT格式')
        setPayload('')
        return
      }
      const decodeBase64 = (str: string) => {
        try { return JSON.stringify(JSON.parse(atob(str.replace(/-/g, '+').replace(/_/g, '/'))), null, 2) } catch { return '解析失败' }
      }
      setHeader(decodeBase64(parts[0]))
      setPayload(decodeBase64(parts[1]))
    } catch (e) {
      setHeader('解析失败')
      setPayload('')
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">JWT解析</h1>
      <div className="mb-6">
        <textarea value={token} onChange={(e) => setToken(e.target.value)} className="w-full h-32 p-4 border border-gray-300 rounded-lg font-mono text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" placeholder="粘贴JWT Token..." />
      </div>
      <button onClick={decode} className="px-8 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition">解析</button>
      <div className="grid md:grid-cols-2 gap-6 mt-8">
        <div>
          <label className="block font-medium mb-2">Header</label>
          <textarea readOnly value={header} className="w-full h-64 p-4 border border-gray-300 rounded-lg font-mono text-sm bg-gray-50" />
        </div>
        <div>
          <label className="block font-medium mb-2">Payload</label>
          <textarea readOnly value={payload} className="w-full h-64 p-4 border border-gray-300 rounded-lg font-mono text-sm bg-gray-50" />
        </div>
      </div>
    </div>
  )
}
