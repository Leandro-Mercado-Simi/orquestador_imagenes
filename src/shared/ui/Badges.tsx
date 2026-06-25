import { type MedicalOrderRead } from "../../entities/orders/order.types"

export const StatusBadge = ({ order }: { order: MedicalOrderRead['order'] }) => {
    switch (order.state) {
        case "Pendiente":
            return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-neutral-100 text-neutral-600">— Pendiente</span>
        case "En Proceso":
            return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-info-100 text-info-700">→ En proceso</span>
        case "Finalizada":
            return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-success-100 text-success-700">✓ Finalizada</span>
        case "Cancelada":
            return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-700">✕ Cancelada</span>
        default:
            return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-neutral-100 text-neutral-600">Desconocido</span>
    }
}

export const PriorityBadge = ({ priority }: { priority: string }) => {
    switch (priority) {
        case "Crítico":
            return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-700 font-bold">● Crítico</span>
        case "Urgente":
            return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-700 font-bold">⚡ Urgente</span>
        case "Prioritario":
            return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-700 font-bold">▲ Prioritario</span>
        case "Rutina":
            return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">Rutina</span>
        default:
            return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-neutral-100 text-neutral-600">{priority}</span>
    }
}

export const ModalityBadge = ({ modality }: { modality: string }) => (
    <span className="inline-block px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-700 font-mono">
        {modality}
    </span>
)