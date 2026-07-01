import { useState, useEffect } from 'react'
import DataTable, { type Column } from '../shared/ui/DataTable'
import { type MedicalOrderRead } from '../entities/orders/order.types'
import { fetchOrders } from '../entities/orders/api/orders.api'
import { ModalityBadge, StatusBadge, PriorityBadge } from '../shared/ui/Badges'

const formatDate = (iso: string) =>
    new Date(iso).toLocaleString('es-AR', {
        day: '2-digit', month: '2-digit', year: 'numeric',
        hour: '2-digit', minute: '2-digit'
    })

const calculateAge = (dob: string) => {
    const diff = Date.now() - new Date(dob).getTime();
    return Math.abs(new Date(diff).getUTCFullYear() - 1970);
}

const columns: Column<MedicalOrderRead>[] = [
    {
        header: 'ID',
        field: 'id' as keyof MedicalOrderRead,
        sortable: true,
        render: (item: MedicalOrderRead) => <span className="font-mono text-xs">{item.id}</span>,
    },
    {
        header: 'Prioridad',
        field: 'order' as keyof MedicalOrderRead,
        sortKey: (item: MedicalOrderRead) => item.order.triage_priority,
        render: (item: MedicalOrderRead) => <PriorityBadge priority={item.order.triage_priority} />,
    },
    {
        header: 'Paciente',
        field: 'patient' as keyof MedicalOrderRead,
        sortKey: (item: MedicalOrderRead) => `${item.patient.lastname} ${item.patient.name}`,
        render: (item: MedicalOrderRead) => (
            <div>
                <p className="font-medium text-neutral-900">
                    {item.patient.lastname}, {item.patient.name}
                </p>
                <p className="text-xs text-neutral-500">DNI {item.patient.dni} · {calculateAge(item.patient.dob)} años</p>
            </div>
        ),
    },
    {
        header: 'Estudio',
        field: 'order' as keyof MedicalOrderRead,
        sortKey: (item: MedicalOrderRead) => item.order.description,
        render: (item: MedicalOrderRead) => (
            <div className="max-w-48">
                <p className="text-neutral-900 truncate" title={item.order.description}>
                    {item.order.description}
                </p>
                <div className="flex items-center gap-2 mt-0.5">
                    <ModalityBadge modality={item.order.modality} />
                </div>
            </div>
        ),
    },
    {
        header: 'Estado',
        field: 'order' as keyof MedicalOrderRead,
        sortKey: (item: MedicalOrderRead) => item.order.state,
        render: (item: MedicalOrderRead) => <StatusBadge order={item.order} />,
    },
    {
        header: 'Fecha orden',
        field: 'order' as keyof MedicalOrderRead,
        sortKey: (item: MedicalOrderRead) => new Date(item.order.date).getTime(),
        render: (item: MedicalOrderRead) => (
            <span className="text-xs text-neutral-500 whitespace-nowrap">
                {formatDate(item.order.date)}
            </span>
        ),
    },
]

const HistoryPage = () => {
    const [isLoading, setIsLoading] = useState(true)
    const [items, setItems] = useState<MedicalOrderRead[]>([])

    const loadOrders = async () => {
        setIsLoading(true);
        try {
            const data = await fetchOrders();
            // TODO: Pasar filtros a la API para traer solo resueltas
            setItems(data.items.filter(o => o.order.state === "Finalizada" || o.order.state === "Cancelada"));
        } catch (error) {
            console.error("Failed to load orders", error);
        } finally {
            setIsLoading(false);
        }
    }

    useEffect(() => {
        loadOrders();
    }, []);

    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-semibold text-neutral-900">Historial de Estudios</h1>
                    <p className="text-sm text-neutral-500 mt-0.5 flex items-center gap-2">
                        Órdenes médicas procesadas
                    </p>
                </div>
            </div>

            <div className="bg-white border border-neutral-200 rounded-xl shadow-sm overflow-x-auto">
                <DataTable<MedicalOrderRead>
                    columns={columns}
                    data={items}
                    isLoading={isLoading}
                    emptyMessage="No se encontraron órdenes resueltas."
                />
            </div>
        </div>
    )
}

export default HistoryPage
