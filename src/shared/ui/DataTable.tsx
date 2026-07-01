import React, { useState, useMemo } from 'react'
import Button from './Button';
import Spinner from './Spinner';

export interface Column<T> {
    header: string;
    field: keyof T;
    render?: (value: T) => React.ReactNode;
    sortable?: boolean;
    sortKey?: (value: T) => string | number | boolean;
}

interface DataTableProps<T> {
    columns: Column<T>[];
    data: T[];
    isLoading?: boolean;
    emptyMessage?: string;
    onEdit?: (item: T) => void;
    onDelete?: (item: T) => void
}

const DataTable = <T extends { id: number | string }>({ columns, data, isLoading, emptyMessage, onEdit, onDelete }: DataTableProps<T>) => {
    const [sortConfig, setSortConfig] = useState<{ column: Column<T>, direction: 'asc' | 'desc' } | null>(null);

    const handleSort = (column: Column<T>) => {
        if (!column.sortable && !column.sortKey && typeof column.field !== 'string') return;
        
        let direction: 'asc' | 'desc' = 'asc';
        if (sortConfig && sortConfig.column.header === column.header && sortConfig.direction === 'asc') {
            direction = 'desc';
        }
        setSortConfig({ column, direction });
    };

    const sortedData = useMemo(() => {
        if (!sortConfig) return data;
        
        return [...data].sort((a, b) => {
            const { column, direction } = sortConfig;
            
            let aValue: any;
            let bValue: any;
            
            if (column.sortKey) {
                aValue = column.sortKey(a);
                bValue = column.sortKey(b);
            } else {
                aValue = a[column.field];
                bValue = b[column.field];
            }

            if (aValue === bValue) return 0;
            
            if (aValue === null || aValue === undefined) return 1;
            if (bValue === null || bValue === undefined) return -1;

            if (typeof aValue === 'string' && typeof bValue === 'string') {
                const comparison = aValue.localeCompare(bValue);
                return direction === 'asc' ? comparison : -comparison;
            }

            if (aValue < bValue) return direction === 'asc' ? -1 : 1;
            if (aValue > bValue) return direction === 'asc' ? 1 : -1;
            
            return 0;
        });
    }, [data, sortConfig]);

    if (isLoading) return (
        <div className='flex justify-center py-12'>
            <Spinner message='Cargando, por favor espere...' />
        </div>
    )

    if (data.length === 0) return (
        <div className='text-center py-12 text-text-primary text-sm'>
            {emptyMessage}
        </div>
    )

    return (
        <table className='w-full text-sm'>
            <thead>
                <tr className='border-b border-neutral-300 bg-background-secondary'>
                    {columns.map((column) => {
                        const isSortable = column.sortable || column.sortKey;
                        return (
                            <th 
                                key={column.header} 
                                className={`px-4 py-3 text-left font-medium text-primary-500 ${isSortable ? 'cursor-pointer select-none hover:bg-neutral-100' : ''}`}
                                onClick={() => isSortable && handleSort(column)}
                            >
                                <div className="flex items-center gap-1">
                                    {column.header}
                                    {isSortable && (
                                        <span className="text-xs text-neutral-400">
                                            {sortConfig?.column.header === column.header 
                                                ? (sortConfig.direction === 'asc' ? '↑' : '↓') 
                                                : '↕'}
                                        </span>
                                    )}
                                </div>
                            </th>
                        );
                    })}
                    {(onEdit || onDelete) && (
                        <th className="px-4 py-3 text-right font-medium text-text-primary">
                            Acciones
                        </th>
                    )}
                </tr>
            </thead>
            <tbody className="divide-y divide-neutral-300">
                {sortedData.map((item) => (
                    <tr key={item.id} className="hover:bg-background-secondary transition-colors">
                        {columns.map((column) => (
                            <td key={column.header} className="px-4 py-3 text-text-primary">
                                {column.render
                                    ? column.render(item)
                                    : (item[column.field] as React.ReactNode)}
                            </td>
                        ))}
                        {(onEdit || onDelete) && (
                            <td className='px-4 py-3'>
                                <div className='flex justify-end gap-2'>
                                    {onEdit && (
                                        <Button variant='primary' styleVariant='outlined' size='sm' onClick={() => onEdit(item)} >
                                            Editar
                                        </Button>
                                    )}
                                </div>
                            </td>
                        )}
                    </tr>
                ))}
            </tbody>
        </table>
    )
}

export default DataTable