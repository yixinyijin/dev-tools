import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '开发者工具箱 - 免费在线工具集合',
  description: '免费的开发者工具集合，包含JSON格式化、Base64编码、时间戳转换、密码生成等实用工具。',
  keywords: ['开发者工具', 'JSON格式化', 'Base64', '时间戳', '在线工具'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen">{children}</body>
    </html>
  )
}
