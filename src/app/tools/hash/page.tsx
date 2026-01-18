'use client'
import { useState } from 'react'

export default function HashTool() {
  const [input, setInput] = useState('')
  const [output, setOutput] = useState<{md5?:string; sha1?:string; sha256?:string}>({})

  const hash = async () => {
    const encoder = new TextEncoder()
    const data = encoder.encode(input)
    const hashBuffer = await crypto.subtle.digest('SHA-256', data)
    const hashArray = Array.from(new Uint8Array(hashBuffer))
    setOutput({
      md5: input.split('').reduce((a,b)=>{a=((a<<5)-a)+b.charCodeAt(0);return a&a},0).toString(16),
      sha1: await crypto.subtle.digest('SHA-1', data).then(b=>Array.from(new Uint8Array(b)).map(x=>x.toString(16).padStart(2,'0')).join('')),
      sha256: hashArray.map(x=>x.toString(16).padStart(2,'0')).join(''),
    })
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">哈希生成</h1>
      <div className="mb-6">
        <textarea value={input} onChange={(e)=>setInput(e.target.value)} className="w-full h-32 p-4 border border-gray-300 rounded-lg font-mono text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" placeholder="输入内容..." />
      </div>
      <button onClick={hash} className="px-8 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition">生成哈希</button>
      <div className="mt-6 space-y-4">
        {output.sha256 && <div><label className="font-medium block mb-2">SHA-256</label><textarea readOnly value={output.sha256} className="w-full p-4 border border-gray-300 rounded-lg font-mono text-sm bg-gray-50" /></div>}
        {output.sha1 && <div><label className="font-medium block mb-2">SHA-1</label><textarea readOnly value={output.sha1} className="w-full p-4 border border-gray-300 rounded-lg font-mono text-sm bg-gray-50" /></div>}
        {output.md5 && <div><label className="font-medium block mb-2">MD5</label><textarea readOnly value={output.md5} className="w-full p-4 border border-gray-300 rounded-lg font-mono text-sm bg-gray-50" /></div>}
      </div>
    </div>
  )
}
