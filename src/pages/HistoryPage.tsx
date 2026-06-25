import { useState, useEffect } from 'react'
import DataTable from '../shared/ui/DataTable'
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

const columns = [
    {
        header: 'Prioridad',
        field: 'order' as keyof MedicalOrderRead,
        render: (item: MedicalOrderRead) => <PriorityBadge priority={item.order.triage_priority} />,
    },
    {
        header: 'ID',
        field: 'external_id' as keyof MedicalOrderRead,
        render: (item: MedicalOrderRead) => <span className="font-mono text-xs text-neutral-500">{item.external_id}</span>,
    },
    {
        header: 'Paciente',
        field: 'patient' as keyof MedicalOrderRead,
        render: (item: MedicalOrderRead) => (
            <div>
                <p className="font-medium text-neutral-900">{item.patient.lastname}, {item.patient.name}</p>
                <p className="text-xs text-neutral-500">DNI {item.patient.dni} · {calculateAge(item.patient.dob)} años</p>
            </div>
        ),
    },
    {
        header: 'Modalidad',
        field: 'order' as keyof MedicalOrderRead,
        render: (item: MedicalOrderRead) => <ModalityBadge modality={item.order.modality} />,
    },
    {
        header: 'Estudio',
        field: 'order' as keyof MedicalOrderRead,
        render: (item: MedicalOrderRead) => (
            <div className="max-w-48">
                <p className="text-neutral-900 truncate">{item.order.description}</p>
                <p className="text-xs text-neutral-500 truncate">{item.order.diagnosis}</p>
            </div>
        ),
    },
    {
        header: 'Estado',
        field: 'order' as keyof MedicalOrderRead,
        render: (item: MedicalOrderRead) => <StatusBadge order={item.order} />,
    },
    {
        header: 'Fecha',
        field: 'order' as keyof MedicalOrderRead,
        render: (item: MedicalOrderRead) => (
            <span className="text-xs text-neutral-500">{formatDate(item.order.date)}</span>
        ),
    },
]

const HistoryPage = () => {
    const [isLoading, setIsLoading] = useState(true)
    const [items, setItems] = useState<MedicalOrderRead[]>([])
    const [total, setTotal] = useState(0)

    const loadOrders = async () => {
        setIsLoading(true);
        try {
            const data = await fetchOrders();
            // TODO: Pasar filtros a la API para traer solo resueltas
            setItems(data.items.filter(o => o.order.state === "Finalizada" || o.order.state === "Cancelada"));
            setTotal(data.total);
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
