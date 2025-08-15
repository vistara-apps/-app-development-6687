import React from 'react'
import { clsx } from 'clsx'

export function DataTable({ 
  columns, 
  data, 
  variant = 'default',
  className 
}) {
  return (
    <div className={clsx(
      'bg-surface rounded-lg border border-gray-700 shadow-card',
      variant === 'scrollable' && 'overflow-x-auto',
      className
    )}>
      <table className="min-w-full divide-y divide-gray-700">
        <thead className="bg-bg/50">
          <tr>
            {columns.map((column, index) => (
              <th
                key={index}
                className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider"
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-700">
          {data.map((row, rowIndex) => (
            <tr key={rowIndex} className="hover:bg-bg/30 transition-colors">
              {columns.map((column, colIndex) => (
                <td key={colIndex} className="px-6 py-4 whitespace-nowrap text-sm text-text-primary">
                  {column.render ? column.render(row[column.key], row) : row[column.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}