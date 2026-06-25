import { useState, useEffect } from 'react'
import DataTable from '../shared/ui/DataTable'
import { fetchNotifications } from '../entities/orders/api/orders.api'
import type { NotificationRead } from '../entities/orders/order.types'

const formatDate = (iso: string) =>
    new Date(iso).toLocaleString('es-AR', {
        day: '2-digit', month: '2-digit', year: 'numeric',
        hour: '2-digit', minute: '2-digit', second: '2-digit'
    })

const columns = [
    {
        header: 'ID Orden',
        field: 'medical_order_id' as keyof NotificationRead,
        render: (item: NotificationRead) => <span className="font-mono text-xs">{item.medical_order_id}</span>,
    },
    {
        header: 'Paciente (Seudónimo SHA-256)',
        field: 'pseudonym_hash' as keyof NotificationRead,
        render: (item: NotificationRead) => (
            <span className="font-mono text-xs text-neutral-500 truncate block max-w-[200px]" title={item.pseudonym_hash}>
                {item.pseudonym_hash}
            </span>
        ),
    },
    {
        header: 'Estado',
        field: 'status' as keyof NotificationRead,
        render: (item: NotificationRead) => (
            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${
                item.status === 'SUCCESS' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
            }`}>
                {item.status}
            </span>
        ),
    },
    {
        header: 'Error',
        field: 'error_message' as keyof NotificationRead,
        render: (item: NotificationRead) => (
            <span className="text-xs text-red-600">{item.error_message || '-'}</span>
        ),
    },
    {
        header: 'Fecha Emisión',
        field: 'sent_at' as keyof NotificationRead,
        render: (item: NotificationRead) => (
            <span className="text-xs text-neutral-500 whitespace-nowrap">
                {formatDate(item.sent_at)}
            </span>
        ),
    },
]

const AlertsPage = () => {
    const [isLoading, setIsLoading] = useState(true)
    const [items, setItems] = useState<NotificationRead[]>([])

    const loadNotifications = async () => {
        setIsLoading(true);
        try {
            const data = await fetchNotifications();
            setItems(data);
        } catch (error) {
            console.error("Failed to load notifications", error);
        } finally {
            setIsLoading(false);
        }
    }

    useEffect(() => {
        loadNotifications();
    }, []);

    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-semibold text-neutral-900">Auditoría de Notificaciones</h1>
                    <p className="text-sm text-neutral-500 mt-0.5 flex items-center gap-2">
                        Registro de alertas emitidas (Cumplimiento Ley 25.326)
                    </p>
                </div>
            </div>

            <div className="bg-white border border-neutral-200 rounded-xl shadow-sm overflow-x-auto">
                <DataTable<NotificationRead>
                    columns={columns}
                    data={items}
                    isLoading={isLoading}
                    emptyMessage="No se emitieron notificaciones aún."
                />
            </div>
        </div>
    )
}
export default AlertsPage
