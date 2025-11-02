export default function TodoItem({ todo, onToggle, onEdit, onDelete, busy }) {
  return (
    <div className={`item ${todo.completed ? 'done' : ''}`}>
      <input
        type="checkbox"
        checked={!!todo.completed}
        onChange={() => onToggle?.(todo)}
        disabled={busy}
      />
      <div>
        <div className="item-title">{todo.title}</div>
        {todo.description ? (
          <div className="item-desc">{todo.description}</div>
        ) : null}
      </div>
      <button className="btn" onClick={() => onEdit?.(todo)} disabled={busy}>수정</button>
      <button className="btn danger" onClick={() => onDelete?.(todo)} disabled={busy}>삭제</button>
    </div>
  )
}


