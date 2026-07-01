import { useState, useEffect } from 'react'
import DataTable from '../shared/ui/DataTable'
import { fetchNotifications } from '../entities/orders/api/orders.api'
import type { NotificationRead } from '../entities/orders/order.types'

const formatDate = (iso: string) =>
    new Date(iso).toLocaleString('es-AR', {
        day: '2-digit', month: '2-digit', year: 'numeric',
        hour: '2-digit', minute: '2-digit', second: '2-digit'
    })

import { type Column } from '../shared/ui/DataTable';

const columns: Column<NotificationRead>[] = [
    {
        header: 'ID Orden',
        field: 'medical_order_id' as keyof NotificationRead,
        sortable: true,
        render: (item: NotificationRead) => <span className="font-mono text-xs">{item.medical_order_id}</span>,
    },
    {
        header: 'Paciente',
        field: 'pseudonym_hash' as keyof NotificationRead,
        sortKey: (item: NotificationRead) => `${item.patient_lastname} ${item.patient_name}`,
        render: (item: NotificationRead) => (
            <div>
                <p className="font-medium text-neutral-900">
                    {item.patient_lastname}, {item.patient_name}
                </p>
                <span className="font-mono text-xs text-neutral-500 truncate block max-w-[200px]" title={item.pseudonym_hash}>
                    Hash: {item.pseudonym_hash.substring(0, 15)}...
                </span>
            </div>
        ),
    },
    {
        header: 'Estado',
        field: 'status' as keyof NotificationRead,
        sortable: true,
        render: (item: NotificationRead) => {
            let label = item.status;
            let styles = 'bg-neutral-100 text-neutral-700';

            if (item.status === 'SUCCESS') {
                label = 'Enviado';
                styles = 'bg-green-100 text-green-700';
            } else if (item.status === 'FAILED') {
                label = 'Fallido';
                styles = 'bg-red-100 text-red-700';
            } else if (item.status === 'PENDING') {
                label = 'Pendiente';
                styles = 'bg-yellow-100 text-yellow-700';
            }

            return (
                <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${styles}`}>
                    {label}
                </span>
            );
        },
    },
    {
        header: 'Detalle',
        field: 'error_message' as keyof NotificationRead,
        sortable: true,
        render: (item: NotificationRead) => {
            let errorText = item.error_message;
            if (item.status === 'FAILED') {
                errorText = 'Error de conexión o envío';
            }
            return (
                <span className="text-xs text-red-600">{errorText || '-'}</span>
            );
        },
    },
    {
        header: 'Fecha Emisión',
        field: 'sent_at' as keyof NotificationRead,
        sortKey: (item: NotificationRead) => new Date(item.sent_at).getTime(),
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
