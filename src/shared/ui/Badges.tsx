import { type MedicalOrderRead } from "../../entities/orders/order.types"

export const StatusBadge = ({ order }: { order: MedicalOrderRead['order'] }) => {
    if (order.is_critical)
        return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-danger-100 text-danger-700">● Crítica</span>
    if (order.is_completed)
        return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-success-100 text-success-700">✓ Completada</span>
    if (order.is_urgent)
        return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-warning-100 text-warning-700">⚡ Urgente</span>
    if (order.is_active)
        return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-info-100 text-info-700">→ En proceso</span>
    return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-neutral-100 text-neutral-600">— Inactiva</span>
}

export const ModalityBadge = ({ modality }: { modality: string }) => (
    <span className="inline-block px-2 py-0.5 rounded text-xs font-medium bg-primary-100 text-primary-700 font-mono">
        {modality}
    </span>
)