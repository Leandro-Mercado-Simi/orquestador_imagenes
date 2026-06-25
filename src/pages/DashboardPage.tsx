import { useState, useEffect } from 'react'
import DataTable from '../shared/ui/DataTable'
import { type MedicalOrderRead } from '../entities/orders/order.types'
import { ModalityBadge, StatusBadge, PriorityBadge } from '../shared/ui/Badges'
import { fetchOrders } from '../entities/orders/api/orders.api'
import { useWebSocket } from '../shared/lib/hooks/useWebSockets'

const formatDate = (iso: string) =>
    new Date(iso).toLocaleString('es-AR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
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
        header: 'ID externo',
        field: 'external_id' as keyof MedicalOrderRead,
        render: (item: MedicalOrderRead) => (
            <span className="font-mono text-xs text-neutral-500">{item.external_id}</span>
        ),
    },
    {
        header: 'Paciente',
        field: 'patient' as keyof MedicalOrderRead,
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
        header: 'Modalidad',
        field: 'order' as keyof MedicalOrderRead,
        render: (item: MedicalOrderRead) => <ModalityBadge modality={item.order.modality} />,
    },
    {
        header: 'Estudio',
        field: 'order' as keyof MedicalOrderRead,
        render: (item: MedicalOrderRead) => (
            <div className="max-w-48">
                <p className="text-neutral-900 truncate" title={item.order.description}>
                    {item.order.description}
                </p>
                <p className="text-xs text-neutral-500 truncate" title={item.order.diagnosis}>
                    {item.order.diagnosis}
                </p>
            </div>
        ),
    },
    {
        header: 'Origen',
        field: 'source_system' as keyof MedicalOrderRead,
        render: (item: MedicalOrderRead) => (
            <span className="font-mono text-xs text-neutral-500">{item.source_system} ({item.order.location})</span>
        ),
    },
    {
        header: 'Estado',
        field: 'order' as keyof MedicalOrderRead,
        render: (item: MedicalOrderRead) => <StatusBadge order={item.order} />,
    },
    {
        header: 'Fecha orden',
        field: 'order' as keyof MedicalOrderRead,
        render: (item: MedicalOrderRead) => (
            <span className="text-xs text-neutral-500 whitespace-nowrap">
                {formatDate(item.order.date)}
            </span>
        ),
    },
]

const DashboardPage = () => {
    const [isLoading, setIsLoading] = useState(true)
    const [items, setItems] = useState<MedicalOrderRead[]>([])
    const [total, setTotal] = useState(0)

    const loadOrders = async () => {
        setIsLoading(true);
        try {
            const data = await fetchOrders();
            setItems(data.items);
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

    const { isConnected } = useWebSocket((msg) => {
        if (msg === "orders_updated") {
            loadOrders();
        }
    });

    return (
        <div className="flex flex-col gap-6">

            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-semibold text-neutral-900">Órdenes médicas (Cola de Trabajo)</h1>
                    <p className="text-sm text-neutral-500 mt-0.5 flex items-center gap-2">
                        {total} órdenes en total
                        <span className={`inline-block w-2 h-2 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`} title={isConnected ? 'Conectado a WS' : 'Desconectado WS'} />
                    </p>
                </div>
            </div>

            <div className="bg-white border border-neutral-200 rounded-xl shadow-sm overflow-x-auto">
                <DataTable<MedicalOrderRead>
                    columns={columns}
                    data={items}
                    isLoading={isLoading}
                    emptyMessage="No se encontraron órdenes médicas."
                    onEdit={(item) => window.location.href = `/orders/${item.id}`}
                    onDelete={(item) => console.log("Cambiar estado", item.id)}
                />
            </div>

        </div>
    )
}

export default DashboardPage