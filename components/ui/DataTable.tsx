
import React from 'react';

interface DataTableProps<T> {
  columns: string[];
  data: T[];
  renderRow: (item: T, index: number) => React.ReactNode;
  // FIX: Update onRowClick to include the index, so consumers can use it.
  onRowClick?: (item: T, index: number) => void;
  selectedRowIndex?: number;
}

const DataTable = <T,>({ columns, data, renderRow, onRowClick, selectedRowIndex }: DataTableProps<T>): React.ReactElement => {
  return (
    <div className="overflow-x-auto bg-white dark:bg-gray-800 rounded-lg shadow">
      <table className="min-w-full text-sm text-left text-gray-500 dark:text-gray-400">
        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
          <tr>
            {columns.map((col) => (
              <th key={col} scope="col" className="px-4 py-3">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => (
            <tr
              key={index}
              className={`border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 ${onRowClick ? 'cursor-pointer' : ''} ${index === selectedRowIndex ? 'bg-blue-100 dark:bg-blue-900' : ''}`}
              // FIX: Pass the index to the onRowClick handler.
              onClick={() => onRowClick && onRowClick(item, index)}
            >
              {renderRow(item, index)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DataTable;