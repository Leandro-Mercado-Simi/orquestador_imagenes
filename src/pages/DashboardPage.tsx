import { useState } from 'react'
import DataTable from '../shared/ui/DataTable'
import { type MedicalOrderRead } from '../entities/orders/order.types'
import { mockOrders } from '../entities/mocks/ordersMocks'
import { ModalityBadge, StatusBadge } from '../shared/ui/Badges'

const formatDate = (iso: string) =>
    new Date(iso).toLocaleString('es-AR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    })

const columns = [
    {
        header: 'ID externo',
        field: 'external_id' as keyof MedicalOrderRead,
        render: (item: MedicalOrderRead) => (
            <span className="font-mono text-xs text-text-secondary">{item.external_id}</span>
        ),
    },
    {
        header: 'Paciente',
        field: 'patient' as keyof MedicalOrderRead,
        render: (item: MedicalOrderRead) => (
            <div>
                <p className="font-medium text-text-primary">
                    {item.patient.lastname}, {item.patient.name}
                </p>
                <p className="text-xs text-text-secondary">DNI {item.patient.dni} · {item.patient.age} años</p>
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
                <p className="text-text-primary truncate" title={item.order.medical_order}>
                    {item.order.medical_order}
                </p>
                <p className="text-xs text-text-secondary truncate" title={item.order.diagnosis}>
                    {item.order.diagnosis}
                </p>
            </div>
        ),
    },
    {
        header: 'Médico solicitante',
        field: 'order' as keyof MedicalOrderRead,
        render: (item: MedicalOrderRead) => (
            <span className="text-text-primary">{item.order.requesting_physician}</span>
        ),
    },
    {
        header: 'Origen',
        field: 'origin' as keyof MedicalOrderRead,
        render: (item: MedicalOrderRead) => (
            <span className="font-mono text-xs text-text-secondary">{item.origin}</span>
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
            <span className="text-xs text-text-secondary whitespace-nowrap">
                {formatDate(item.order.date)}
            </span>
        ),
    },
]

const DashboardPage = () => {
    const [isLoading] = useState(false)

    const { items, total } = mockOrders

    return (
        <div className="flex flex-col gap-6">

            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-semibold text-text-primary">Órdenes médicas</h1>
                    <p className="text-sm text-text-secondary mt-0.5">
                        {total} órdenes en total
                    </p>
                </div>
            </div>

            <div className="bg-background-secondary border border-neutral-200 rounded-card shadow-card overflow-x-auto">
                <DataTable<MedicalOrderRead>
                    columns={columns}
                    data={items}
                    isLoading={isLoading}
                    emptyMessage="No se encontraron órdenes médicas."
                    onEdit={(item) => console.log('editar', item.id)}
                    onDelete={(item) => console.log("Cambiar estado", item.id)}
                />
            </div>

        </div>
    )
}

export default DashboardPage