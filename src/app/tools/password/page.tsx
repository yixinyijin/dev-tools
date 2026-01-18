'use client'
import { useState } from 'react'

export default function PasswordTool() {
  const [length, setLength] = useState(16)
  const [includeUpper, setIncludeUpper] = useState(true)
  const [includeLower, setIncludeLower] = useState(true)
  const [includeNumbers, setIncludeNumbers] = useState(true)
  const [includeSymbols, setIncludeSymbols] = useState(true)
  const [password, setPassword] = useState('')

  const generate = () => {
    const upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    const lower = 'abcdefghijklmnopqrstuvwxyz'
    const numbers = '0123456789'
    const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?'

    let chars = ''
    if (includeUpper) chars += upper
    if (includeLower) chars += lower
    if (includeNumbers) chars += numbers
    if (includeSymbols) chars += symbols

    if (!chars) {
      setPassword('请至少选择一种字符类型')
      return
    }

    let result = ''
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    setPassword(result)
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">密码生成器</h1>

      <div className="bg-white rounded-xl p-8 shadow-sm mb-6">
        <div className="text-center mb-6">
          <div className="bg-gray-100 p-6 rounded-lg font-mono text-xl break-all">
            {password || '点击生成密码'}
          </div>
        </div>

        <button onClick={generate} className="w-full py-4 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition text-lg font-medium">
          生成密码
        </button>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm">
        <div className="mb-6">
          <label className="block font-medium mb-2">密码长度: {length}</label>
          <input
            type="range"
            min="4"
            max="64"
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="w-full"
          />
        </div>

        <div className="space-y-3">
          <label className="flex items-center">
            <input type="checkbox" checked={includeUpper} onChange={(e) => setIncludeUpper(e.target.checked)} className="mr-3" />
            <span>大写字母 (A-Z)</span>
          </label>
          <label className="flex items-center">
            <input type="checkbox" checked={includeLower} onChange={(e) => setIncludeLower(e.target.checked)} className="mr-3" />
            <span>小写字母 (a-z)</span>
          </label>
          <label className="flex items-center">
            <input type="checkbox" checked={includeNumbers} onChange={(e) => setIncludeNumbers(e.target.checked)} className="mr-3" />
            <span>数字 (0-9)</span>
          </label>
          <label className="flex items-center">
            <input type="checkbox" checked={includeSymbols} onChange={(e) => setIncludeSymbols(e.target.checked)} className="mr-3" />
            <span>特殊符号 (!@#$...)</span>
          </label>
        </div>
      </div>
    </div>
  )
}
