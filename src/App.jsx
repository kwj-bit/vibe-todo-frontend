import { useEffect, useMemo, useState } from 'react'
import { listTodos, createTodo, updateTodo, deleteTodo } from './api/todos'
import TodoForm from './components/TodoForm'
import TodoItem from './components/TodoItem'

export default function App() {
  const [todos, setTodos] = useState([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [limit] = useState(10)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [submitting, setSubmitting] = useState(false)
  const [editing, setEditing] = useState(null)

  const totalPages = useMemo(() => Math.max(Math.ceil(total / limit), 1), [total, limit])

  async function load(p = page) {
    setLoading(true)
    setError('')
    try {
      const data = await listTodos({ page: p, limit })
      setTodos(data.items || [])
      setTotal(data.total || 0)
      setPage(data.page || p)
    } catch (e) {
      setError(e.message || '목록을 불러오지 못했습니다.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load(1) }, [])

  async function handleCreate(values) {
    setSubmitting(true)
    setError('')
    try {
      await createTodo({ ...values, completed: false })
      setEditing(null)
      await load(1)
    } catch (e) {
      setError(e.message || '추가에 실패했습니다.')
    } finally {
      setSubmitting(false)
    }
  }

  async function handleUpdate(values) {
    if (!editing) return
    setSubmitting(true)
    setError('')
    try {
      await updateTodo(editing._id, values)
      setEditing(null)
      await load(page)
    } catch (e) {
      setError(e.message || '수정에 실패했습니다.')
    } finally {
      setSubmitting(false)
    }
  }

  async function handleToggle(todo) {
    try {
      await updateTodo(todo._id, { completed: !todo.completed })
      await load(page)
    } catch (e) {
      setError(e.message || '상태 변경에 실패했습니다.')
    }
  }

  async function handleDelete(todo) {
    if (!confirm('삭제하시겠습니까?')) return
    try {
      await deleteTodo(todo._id)
      // 현재 페이지에 항목이 없어지면 한 페이지 앞으로 이동
      const nextPage = todos.length === 1 && page > 1 ? page - 1 : page
      await load(nextPage)
    } catch (e) {
      setError(e.message || '삭제에 실패했습니다.')
    }
  }

  return (
    <div className="container">
      <div className="app-header">
        <h1 className="title">할일</h1>
        <div className="subtitle">CRUD + 페이지네이션</div>
      </div>
      {error ? <div className="error">{error}</div> : null}

      <div className="card" style={{ marginBottom: 16 }}>
        <h3 style={{ marginTop: 0, marginBottom: 10 }}>{editing ? '할일 수정' : '할일 추가'}</h3>
        <TodoForm
          initialValue={editing}
          submitting={submitting}
          onSubmit={editing ? handleUpdate : handleCreate}
          onCancel={() => setEditing(null)}
        />
      </div>

      <div className="card">
        {loading ? (
          <div className="subtitle">불러오는 중...</div>
        ) : todos.length === 0 ? (
          <div className="subtitle">항목이 없습니다.</div>
        ) : (
          <div className="list">
            {todos.map((t) => (
              <TodoItem
                key={t._id}
                todo={t}
                onToggle={handleToggle}
                onEdit={setEditing}
                onDelete={handleDelete}
                busy={submitting}
              />
            ))}
          </div>
        )}
      </div>

      <div className="pagination">
        <button className="btn" onClick={() => load(Math.max(page - 1, 1))} disabled={page <= 1 || loading}>이전</button>
        <span className="meta">{page} / {totalPages} (총 {total})</span>
        <button className="btn" onClick={() => load(Math.min(page + 1, totalPages))} disabled={page >= totalPages || loading}>다음</button>
      </div>
    </div>
  )
}


