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

const priorityMap: Record<string, number> = {
    "Crítico": 1,
    "Urgente": 2,
    "Prioritario": 3,
    "Rutina": 4
};

const getPriorityWeight = (p: string) => priorityMap[p] || 99;

import { type Column } from '../shared/ui/DataTable';

const columns: Column<MedicalOrderRead>[] = [
    {
        header: 'Prioridad',
        field: 'order' as keyof MedicalOrderRead,
        sortKey: (item: MedicalOrderRead) => getPriorityWeight(item.order.triage_priority),
        render: (item: MedicalOrderRead) => <PriorityBadge priority={item.order.triage_priority} />,
    },
    {
        header: 'ID externo',
        field: 'external_id' as keyof MedicalOrderRead,
        sortable: true,
        render: (item: MedicalOrderRead) => (
            <span className="font-mono text-xs text-neutral-500">{item.external_id}</span>
        ),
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
        header: 'Modalidad',
        field: 'order' as keyof MedicalOrderRead,
        sortKey: (item: MedicalOrderRead) => item.order.modality,
        render: (item: MedicalOrderRead) => <ModalityBadge modality={item.order.modality} />,
    },
    {
        header: 'Estudio',
        field: 'order' as keyof MedicalOrderRead,
        sortKey: (item: MedicalOrderRead) => item.order.description,
        render: (item: MedicalOrderRead) => (
            <div className="max-w-48 md:max-w-xs lg:max-w-md">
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
        sortable: true,
        render: (item: MedicalOrderRead) => (
            <span className="font-mono text-xs text-neutral-500">{item.source_system} ({item.order.location})</span>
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

const DashboardPage = () => {
    const [isLoading, setIsLoading] = useState(true)
    const [items, setItems] = useState<MedicalOrderRead[]>([])
    const [total, setTotal] = useState(0)

    const [searchTerm, setSearchTerm] = useState('')
    const [filterPriority, setFilterPriority] = useState('ALL')

    const loadOrders = async () => {
        setIsLoading(true);
        try {
            const data = await fetchOrders();
            const sortedData = data.items.sort((a, b) => {
                const pA = getPriorityWeight(a.order.triage_priority);
                const pB = getPriorityWeight(b.order.triage_priority);
                if (pA !== pB) {
                    return pA - pB;
                }
                return new Date(b.order.date).getTime() - new Date(a.order.date).getTime();
            });
            setItems(sortedData);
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

    useWebSocket((msg) => {
        if (msg === "orders_updated") {
            loadOrders();
        }
    });

    const filteredItems = items.filter(item => {
        const term = searchTerm.toLowerCase();
        const matchesSearch = 
            item.patient.name.toLowerCase().includes(term) ||
            item.patient.lastname.toLowerCase().includes(term) ||
            item.patient.dni.includes(term) ||
            item.order.description.toLowerCase().includes(term);
        
        const matchesPriority = filterPriority === 'ALL' || item.order.triage_priority === filterPriority;

        return matchesSearch && matchesPriority;
    });

    const criticalCount = items.filter(i => i.order.triage_priority === 'Crítico').length;
    const pendingCount = items.filter(i => i.order.state === 'Pendiente').length;

    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-semibold text-neutral-900">Cola de Trabajo</h1>
                    <p className="text-sm text-neutral-500 mt-1">
                        Gestión y priorización de estudios por imágenes
                    </p>
                </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white border border-neutral-200 rounded-xl p-4 shadow-sm flex flex-col">
                    <span className="text-sm font-medium text-neutral-500 mb-1">Total de Órdenes</span>
                    <span className="text-2xl font-bold text-neutral-900">{total}</span>
                </div>
                <div className="bg-white border border-red-100 rounded-xl p-4 shadow-sm flex flex-col">
                    <span className="text-sm font-medium text-red-600 mb-1">Casos Críticos</span>
                    <span className="text-2xl font-bold text-red-700">{criticalCount}</span>
                </div>
                <div className="bg-white border border-yellow-100 rounded-xl p-4 shadow-sm flex flex-col">
                    <span className="text-sm font-medium text-yellow-600 mb-1">Pendientes de Atención</span>
                    <span className="text-2xl font-bold text-yellow-700">{pendingCount}</span>
                </div>
            </div>

            {/* Filters */}
            <div className="bg-white border border-neutral-200 rounded-xl p-4 shadow-sm flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                    <input 
                        type="text" 
                        placeholder="Buscar por paciente, DNI o estudio..." 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full px-4 py-2 border border-neutral-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 transition-shadow"
                    />
                </div>
                <div className="sm:w-64">
                    <select 
                        value={filterPriority}
                        onChange={(e) => setFilterPriority(e.target.value)}
                        className="w-full px-4 py-2 border border-neutral-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white transition-shadow cursor-pointer"
                    >
                        <option value="ALL">Todas las prioridades</option>
                        <option value="Crítico">Crítico</option>
                        <option value="Urgente">Urgente</option>
                        <option value="Prioritario">Prioritario</option>
                        <option value="Rutina">Rutina</option>
                    </select>
                </div>
            </div>

            <div className="bg-white border border-neutral-200 rounded-xl shadow-sm overflow-x-auto">
                <DataTable<MedicalOrderRead>
                    columns={columns}
                    data={filteredItems}
                    isLoading={isLoading}
                    emptyMessage="No se encontraron órdenes médicas que coincidan con los filtros."
                    onEdit={(item) => window.location.href = `/orders/${item.id}`}
                />
            </div>

        </div>
    )
}

export default DashboardPage