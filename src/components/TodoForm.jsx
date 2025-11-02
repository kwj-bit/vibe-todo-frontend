import { useState, useEffect } from 'react'

export default function TodoForm({ initialValue, onSubmit, onCancel, submitting }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')

  useEffect(() => {
    if (initialValue) {
      setTitle(initialValue.title || '')
      setDescription(initialValue.description || '')
    } else {
      setTitle('')
      setDescription('')
    }
  }, [initialValue])

  function handleSubmit(e) {
    e.preventDefault()
    onSubmit?.({ title: title.trim(), description: description.trim() || undefined })
  }

  return (
    <form onSubmit={handleSubmit} className="stack">
      <input
        type="text"
        placeholder="제목"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="설명 (선택)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <div className="row">
        <button className="btn primary" type="submit" disabled={submitting}>{initialValue ? '수정' : '추가'}</button>
        {onCancel && (
          <button className="btn" type="button" onClick={onCancel} disabled={submitting}>취소</button>
        )}
      </div>
    </form>
  )
}


