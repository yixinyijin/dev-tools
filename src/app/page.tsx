'use client'
import { useState } from 'react'

const tools = [
  { id: 'json', name: 'JSON格式化', icon: '📋', desc: 'JSON格式化、压缩、验证' },
  { id: 'base64', name: 'Base64编码', icon: '🔐', desc: '文本与Base64相互转换' },
  { id: 'timestamp', name: '时间戳', icon: '🕐', desc: '时间戳与日期互转' },
  { id: 'url', name: 'URL编码', icon: '🔗', desc: 'URL编码/解码工具' },
  { id: 'hash', name: '哈希生成', icon: '🔑', desc: 'MD5、SHA1、SHA256' },
  { id: 'password', name: '密码生成', icon: '🔑', desc: '随机密码生成器' },
  { id: 'color', name: '颜色转换', icon: '🎨', desc: 'HEX/RGB/HSL互转' },
  { id: 'unit', name: '单位换算', icon: '📏', desc: '长度/重量/温度换算' },
  { id: 'jwt', name: 'JWT解析', icon: '🎫', desc: '解码JWT Token' },
  { id: 'cron', name: 'Cron表达式', icon: '⏰', desc: 'Cron表达式生成器' },
]

export default function Home() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">开发者工具箱</h1>
        <p className="text-gray-600 text-lg">免费在线工具集合，助力开发者提高效率</p>
      </header>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {tools.map(tool => (
          <a key={tool.id} href={`/tools/${tool.id}`}
             className="block bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition text-center">
            <span className="text-4xl mb-4 block">{tool.icon}</span>
            <h3 className="font-semibold text-gray-900 mb-1">{tool.name}</h3>
            <p className="text-sm text-gray-500">{tool.desc}</p>
          </a>
        ))}
      </div>

      <section className="mt-16 bg-white rounded-xl p-8 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900 mb-6">常用工具</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <ToolCard title="JSON格式化" href="/tools/json" />
          <ToolCard title="时间戳转换" href="/tools/timestamp" />
          <ToolCard title="Base64编码" href="/tools/base64" />
          <ToolCard title="密码生成" href="/tools/password" />
        </div>
      </section>
    </div>
  )
}

function ToolCard({ title, href }: { title: string; href: string }) {
  return (
    <a href={href} className="block p-4 border border-gray-200 rounded-lg hover:border-primary-500 transition">
      <span className="text-primary-600 font-medium">{title} →</span>
    </a>
  )
}
