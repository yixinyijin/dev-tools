'use client'
import { useState } from 'react'

export default function CronTool() {
  const [cron, setCron] = useState('* * * * *')
  const [desc, setDesc] = useState('每分钟执行一次')

  const descriptions: {[key: string]: string} = {
    '* * * * *': '每分钟执行一次',
    '0 * * * *': '每小时执行一次',
    '0 0 * * *': '每天凌晨0点执行',
    '0 0 * * 1': '每周一凌晨0点执行',
    '0 0 1 * *': '每月1号凌晨0点执行',
    '*/5 * * * *': '每5分钟执行一次',
    '0 */2 * * *': '每2小时执行一次',
  }

  const parseCron = (c: string) => {
    setCron(c)
    setDesc(descriptions[c] || '自定义Cron表达式')
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Cron表达式</h1>
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block font-medium mb-2">Cron表达式</label>
          <input type="text" value={cron} onChange={(e) => parseCron(e.target.value)} className="w-full p-4 border border-gray-300 rounded-lg font-mono text-lg" placeholder="* * * * *" />
          <p className="mt-4 text-gray-600">格式: 分 时 日 月 周</p>
        </div>
        <div>
          <label className="block font-medium mb-2">含义</label>
          <div className="p-4 bg-primary-50 text-primary-700 rounded-lg">{desc}</div>
        </div>
      </div>
      <div className="mt-8">
        <h3 className="font-semibold mb-4">常用表达式</h3>
        <div className="grid gap-2">
          {Object.entries(descriptions).map(([c, d]) => (
            <button key={c} onClick={() => parseCron(c)} className="text-left p-3 border border-gray-200 rounded-lg hover:border-primary-500 transition">
              <code className="text-primary-600">{c}</code> - {d}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
