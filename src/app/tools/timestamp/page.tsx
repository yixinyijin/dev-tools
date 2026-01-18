'use client'
import { useState, useEffect } from 'react'

export default function TimestampTool() {
  const [timestamp, setTimestamp] = useState('')
  const [dateStr, setDateStr] = useState('')
  const [now, setNow] = useState(Date.now())

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [])

  const formatTimestamp = (ts: number) => {
    const date = new Date(ts)
    return date.toLocaleString('zh-CN', { hour12: false })
  }

  const fromTimestamp = () => {
    if (timestamp) {
      setDateStr(formatTimestamp(Number(timestamp) * 1000))
    }
  }

  const fromDate = () => {
    if (dateStr) {
      const date = new Date(dateStr)
      setTimestamp(Math.floor(date.getTime() / 1000).toString())
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">时间戳转换</h1>

      <div className="bg-white rounded-xl p-8 shadow-sm mb-6">
        <div className="text-center mb-8">
          <div className="text-4xl font-mono text-primary-600">{now}</div>
          <div className="text-gray-500 mt-2">当前时间戳（毫秒）</div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <label className="block font-medium mb-2">时间戳（秒）</label>
            <input
              type="text"
              value={timestamp}
              onChange={(e) => setTimestamp(e.target.value)}
              className="w-full p-4 border border-gray-300 rounded-lg font-mono focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="输入时间戳..."
            />
            <button onClick={fromTimestamp} className="mt-4 w-full px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition">
              转换为日期
            </button>
          </div>

          <div>
            <label className="block font-medium mb-2">日期时间</label>
            <input
              type="datetime-local"
              value={dateStr}
              onChange={(e) => setDateStr(e.target.value)}
              className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <button onClick={fromDate} className="mt-4 w-full px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition">
              转换为时间戳
            </button>
          </div>
        </div>
      </div>

      <div className="bg-gray-100 rounded-xl p-6">
        <h3 className="font-semibold mb-4">常用时间戳</h3>
        <div className="grid gap-2 font-mono text-sm">
          <div className="flex justify-between"><span>1分钟前</span><span>{Math.floor(now/1000) - 60}</span></div>
          <div className="flex justify-between"><span>1小时前</span><span>{Math.floor(now/1000) - 3600}</span></div>
          <div className="flex justify-between"><span>1天前</span><span>{Math.floor(now/1000) - 86400}</span></div>
          <div className="flex justify-between"><span>1周前</span><span>{Math.floor(now/1000) - 604800}</span></div>
        </div>
      </div>
    </div>
  )
}
