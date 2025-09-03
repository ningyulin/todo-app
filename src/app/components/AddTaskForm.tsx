'use client'

import { useState } from 'react'

interface AddTaskFormProps {
  onSubmit: (title: string, text: string) => Promise<void>
  loading?: boolean
}

export default function AddTaskForm({ onSubmit, loading }: AddTaskFormProps) {
  const [title, setTitle] = useState('')
  const [text, setText] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return
    
    try {
      await onSubmit(title, text)
      setTitle('')
      setText('')
    } catch (error) {
      console.error('提交失败:', error)
    }
  }

  return (
    <div className="card">
      <h2>添加新任务</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">任务标题</label>
          <input
            id="title"
            type="text"
            className="form-control"
            placeholder="请输入任务标题"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            disabled={loading}
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="text">任务详情</label>
          <textarea
            id="text"
            className="form-control"
            placeholder="请输入任务详情（可选）"
            rows={3}
            value={text}
            onChange={(e) => setText(e.target.value)}
            disabled={loading}
          />
        </div>
        
        <button 
          type="submit" 
          className="btn btn-primary"
          disabled={loading || !title.trim()}
        >
          {loading ? '添加中...' : '添加任务'}
        </button>
      </form>
    </div>
  )
}