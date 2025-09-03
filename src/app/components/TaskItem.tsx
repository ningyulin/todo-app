import { Task } from '../gen/proto/task_pb'

interface TaskItemProps {
  task: Task
}

export default function TaskItem({ task }: TaskItemProps) {
  const formatDate = (timestamp: number) => {
    return new Date(timestamp * 1000).toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <li className="task-item">
      <div className="task-header">
        <h3 className="task-title">{task.title}</h3>
        <span className={`task-status ${task.completed ? 'status-completed' : 'status-pending'}`}>
          {task.completed ? '已完成' : '待完成'}
        </span>
      </div>
      <p className="task-text">{task.text}</p>
      <div className="task-date">创建时间: {formatDate(Number(task.createdAt))}</div>
    </li>
  )
}