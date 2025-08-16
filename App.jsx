import React, { useState } from 'react'
import premade from './data/premadeLibrary'
export default function App(){
  const [grade, setGrade] = useState('Class 5')
  const [open, setOpen] = useState(null)
  const list = premade.CBSE.worksheets[grade] || []
  return (
    <div className="min-h-screen p-6">
      <h1 className="text-2xl font-bold mb-4">EduBuddy — CBSE (detailed worksheets)</h1>
      <div className="mb-4">
        <label className="mr-2">Select Grade:</label>
        <select value={grade} onChange={e=> setGrade(e.target.value)} className="p-2 border rounded">
          {Object.keys(premade.CBSE.worksheets).map(g=> <option key={g} value={g}>{g}</option>)}
        </select>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <div className="font-semibold mb-2">Worksheets</div>
          <div className="space-y-2">
            {list.map((w,i)=> (
              <div key={i} className="p-3 border rounded flex items-center justify-between">
                <div>
                  <div className="font-medium">{w.title}</div>
                  <div className="text-xs text-slate-500">{w.subject} • {w.chapter}</div>
                </div>
                <button onClick={()=> setOpen(w)} className="px-2 py-1 bg-emerald-400 text-white rounded">Open</button>
              </div>
            ))}
          </div>
        </div>
        <div>
          <div className="font-semibold mb-2">Viewer</div>
          {open ? (
            <div className="p-3 border rounded bg-white">
              <div className="font-bold">{open.title}</div>
              <div className="text-xs text-slate-500 mb-2">{open.subject} • {open.chapter}</div>
              <div className="space-y-3">
                {open.items.map((it,idx)=> (
                  <div key={idx} className="p-2 border rounded bg-slate-50">
                    <div className="font-medium">Q{idx+1}: {it.question}</div>
                    <div className="mt-2"><strong>Answer:</strong> {it.answer}</div>
                    <div className="mt-2 text-sm text-slate-600"><strong>Explanation:</strong> {it.explanation}</div>
                  </div>
                ))}
              </div>
            </div>
          ) : <div className="p-3 border rounded bg-white text-slate-500">Select a worksheet to view detailed Q&A.</div>}
        </div>
      </div>
    </div>
  )
}