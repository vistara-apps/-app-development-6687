import React from 'react'

export default function DataTable({ columns, data, variant = 'default' }) {
  return (
    <div className={`card ${variant === 'scrollable' ? 'overflow-x-auto' : ''}`}>
      <table className="min-w-full">
        <thead>
          <tr className="border-b border-surface">
            {columns.map((column, index) => (
              <th key={index} className="text-left py-3 px-4 text-text-secondary text-sm font-medium">
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, rowIndex) => (
            <tr key={rowIndex} className="border-b border-surface/50 hover:bg-surface/30">
              {columns.map((column, colIndex) => (
                <td key={colIndex} className="py-3 px-4 text-text-primary">
                  {column.accessor ? row[column.accessor] : column.cell(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}