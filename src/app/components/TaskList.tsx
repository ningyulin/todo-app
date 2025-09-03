import { Task } from '../gen/proto/task_pb'
import TaskItem from './TaskItem'

interface TaskListProps {
  tasks: Task[]
  loading?: boolean
  error?: string | null
  onRetry?: () => void
}

export default function TaskList({ tasks, loading, error, onRetry }: TaskListProps) {
  if (loading) {
    return <div className="loading">加载中...</div>
  }

  if (error) {
    return (
      <div className="error">
        <p>加载失败: {error}</p>
        {onRetry && (
          <button className="btn" onClick={onRetry} style={{ marginTop: '10px' }}>
            重试
          </button>
        )}
      </div>
    )
  }

  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <h3>暂无任务</h3>
        <p>添加您的第一个任务开始吧</p>
      </div>
    )
  }

  return (
    <div className="card">
      <h2>任务列表 ({tasks.length})</h2>
      <ul className="task-list">
        {tasks.map((task) => (
          <TaskItem key={task.id} task={task} />
        ))}
      </ul>
    </div>
  )
}