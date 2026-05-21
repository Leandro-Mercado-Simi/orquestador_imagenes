import React from 'react'
import Button from './Button';
import Spinner from './Spinner';

interface Column<T> {
    header: string;
    field: keyof T;
    render?: (value: T) => React.ReactNode;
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
                    {columns.map((column) => (
                        <th key={column.header} className='px-4 py-3 text-left font-medium text-primary-500'>
                            {column.header}
                        </th>
                    ))}
                    {(onEdit || onDelete) && (
                        <th className="px-4 py-3 text-right font-medium text-text-primary">
                            Acciones
                        </th>
                    )}
                </tr>
            </thead>
            <tbody className="divide-y divide-neutral-300">
                {data.map((item) => (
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
                                    {onDelete && (
                                        <Button variant='primary' styleVariant='outlined' size='sm' onClick={() => onDelete(item)} >
                                            Cambiar estado
                                        </Button>
                                    )}
                                    {onEdit && (
                                        <Button variant='info' styleVariant='ghost' size='sm' onClick={() => onEdit(item)} >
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