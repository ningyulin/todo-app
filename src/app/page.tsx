'use client'

import { useState, useEffect } from 'react'
import { createPromiseClient } from '@connectrpc/connect'
import { createConnectTransport } from '@connectrpc/connect-web'
import { TodoService } from './gen/proto/task_connect'
 
import TaskList from './components/TaskList'
import AddTaskForm from './components/AddTaskForm'
import { Task } from './gen/proto/task_pb'

// 创建传输层
const transport = createConnectTransport({
  baseUrl: typeof window !== 'undefined' ? 'http://localhost:8081' : '',
})

// 创建客户端
const client = createPromiseClient(TodoService, transport)

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(false)
  const [adding, setAdding] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // 获取任务列表
  const fetchTasks = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await client.getTasks({})
      setTasks(response.tasks)
    } catch (error) {
      console.error('获取任务失败:', error)
      setError(error instanceof Error ? error.message : '未知错误')
    } finally {
      setLoading(false)
    }
  }

  // 添加新任务
  const addTask = async (title: string, text: string) => {
    setAdding(true)
    setError(null)
    try {
      await client.addTask({ title, text })
      await fetchTasks() // 添加成功后刷新列表
    } catch (error) {
      console.error('添加任务失败:', error)
      setError(error instanceof Error ? error.message : '未知错误')
      throw error // 重新抛出错误以便表单处理
    } finally {
      setAdding(false)
    }
  }

  // 组件挂载时获取任务
  useEffect(() => {
    fetchTasks()
  }, [])

  return (
    <main>
      <AddTaskForm onSubmit={addTask} loading={adding} />
      <TaskList 
        tasks={tasks} 
        loading={loading} 
        error={error}
        onRetry={fetchTasks}
      />
    </main>
  )
}