import React from 'react'

export default function ActionBar({ workflow }) {
  if (!workflow) return null

  const actions = workflow.suggested_actions ?? []

  if (actions.length === 0) return null

  function handleAction(action) {
    alert(`${action} triggered for ${workflow.id}`)
  }

  return (
    <div
      style={{
        borderTop: '1px solid var(--border)',
        padding: '12px 20px',
        display: 'flex',
        gap: '10px',
        flexWrap: 'wrap',
        background: 'var(--bg-elevated)',
      }}
    >
      {actions.map(action => (
        <button
          key={action}
          onClick={() => handleAction(action)}
          style={{
            background: 'var(--accent)',
            color: '#000000',
            border: 'none',
            borderRadius: '6px',
            padding: '8px 12px',
            fontSize: '11px',
            cursor: 'pointer',
          }}
        >
          {action.replace(/_/g, ' ')}
        </button>
      ))}
    </div>
  )
}