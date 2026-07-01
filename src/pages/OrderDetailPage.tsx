import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { fetchOrderById, updateOrderState, updateOrderObservations } from '../entities/orders/api/orders.api'
import type { MedicalOrderRead, OrderState } from '../entities/orders/order.types'
import { ModalityBadge, PriorityBadge } from '../shared/ui/Badges'
import Button from '../shared/ui/Button'

const OrderDetailPage = () => {
    const { id } = useParams<{ id: string }>()
    const navigate = useNavigate()
    const [order, setOrder] = useState<MedicalOrderRead | null>(null)
    const [isLoading, setIsLoading] = useState(true)
    const [observations, setObservations] = useState('')
    const [isSavingObs, setIsSavingObs] = useState(false)

    useEffect(() => {
        if (!id) return;
        const load = async () => {
            setIsLoading(true);
            try {
                const data = await fetchOrderById(Number(id));
                setOrder(data);
                setObservations(data.order.observations || '');
            } catch (err) {
                console.error(err);
            } finally {
                setIsLoading(false);
            }
        }
        load();
    }, [id]);

    const handleStateChange = async (newState: string) => {
        if (!order) return;
        try {
            await updateOrderState(order.id, newState);
            setOrder({ ...order, order: { ...order.order, state: newState as OrderState } });
        } catch (e) {
            alert('Error al actualizar el estado de la orden');
        }
    }

    const handleSaveObservations = async () => {
        if (!order) return;
        setIsSavingObs(true);
        try {
            await updateOrderObservations(order.id, observations);
            setOrder({ ...order, order: { ...order.order, observations } });
            alert('Observaciones guardadas con éxito');
        } catch (e) {
            alert('Error al guardar observaciones');
        } finally {
            setIsSavingObs(false);
        }
    }

    if (isLoading) return <div className="p-8 text-center text-neutral-500">Cargando detalles...</div>
    if (!order) return <div className="p-8 text-center text-red-500">Orden no encontrada</div>

    return (
        <div className="flex flex-col gap-6 max-w-4xl mx-auto pb-12">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Button onClick={() => navigate(-1)} styleVariant="outlined" size="sm">
                        ← Volver
                    </Button>
                    <h1 className="text-xl font-semibold text-neutral-900">
                        Orden #{order.id} <span className="text-sm font-mono text-neutral-500 ml-2">EXT: {order.external_id}</span>
                    </h1>
                </div>
                <div className="flex items-center gap-4">
                    <PriorityBadge priority={order.order.triage_priority} />
                    <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-neutral-500">Estado:</span>
                        <select 
                            value={order.order.state} 
                            onChange={(e) => handleStateChange(e.target.value)}
                            className="text-sm border border-neutral-300 rounded-md px-2 py-1 focus:ring-2 focus:ring-primary-500 bg-white"
                        >
                            <option value="Pendiente">Pendiente</option>
                            <option value="En Proceso">En Proceso</option>
                            <option value="Finalizada">Finalizada</option>
                            <option value="Cancelada">Cancelada</option>
                        </select>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white border border-neutral-200 rounded-xl shadow-sm p-6 flex flex-col gap-4">
                    <h2 className="text-lg font-medium text-neutral-900 border-b border-neutral-100 pb-2">Datos del Paciente</h2>
                    <div>
                        <p className="text-sm text-neutral-500">Nombre completo</p>
                        <p className="text-base font-medium">{order.patient.lastname}, {order.patient.name}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <p className="text-sm text-neutral-500">DNI</p>
                            <p className="text-base font-medium">{order.patient.dni}</p>
                        </div>
                        <div>
                            <p className="text-sm text-neutral-500">Fecha de Nac.</p>
                            <p className="text-base font-medium">{order.patient.dob}</p>
                        </div>
                        <div>
                            <p className="text-sm text-neutral-500">Sexo</p>
                            <p className="text-base font-medium">{order.patient.sex}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white border border-neutral-200 rounded-xl shadow-sm p-6 flex flex-col gap-4">
                    <h2 className="text-lg font-medium text-neutral-900 border-b border-neutral-100 pb-2">Estudio Solicitado</h2>
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm text-neutral-500">Modalidad / Descripción</p>
                            <p className="text-base font-medium flex items-center gap-2">
                                <ModalityBadge modality={order.order.modality} />
                                {order.order.description}
                            </p>
                        </div>
                    </div>
                    <div>
                        <p className="text-sm text-neutral-500">Diagnóstico</p>
                        <p className="text-base font-medium">{order.order.diagnosis}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <p className="text-sm text-neutral-500">Ubicación</p>
                            <p className="text-base font-medium">{order.order.location}</p>
                        </div>
                        <div>
                            <p className="text-sm text-neutral-500">Setting</p>
                            <p className="text-base font-medium">{order.order.study_setting}</p>
                        </div>
                        <div>
                            <p className="text-sm text-neutral-500">Médico solicitante</p>
                            <p className="text-base font-medium">{order.order.requesting_physician}</p>
                        </div>
                        <div>
                            <p className="text-sm text-neutral-500">Origen</p>
                            <p className="text-base font-medium">{order.source_system}</p>
                        </div>
                    </div>
                </div>
                
                <div className="md:col-span-2 bg-white border border-neutral-200 rounded-xl shadow-sm p-6 flex flex-col gap-4">
                    <h2 className="text-lg font-medium text-neutral-900 border-b border-neutral-100 pb-2">Observaciones Clínicas</h2>
                    <textarea 
                        className="w-full border border-neutral-300 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" 
                        rows={4}
                        placeholder="Escriba aquí las observaciones clínicas adicionales..."
                        value={observations}
                        onChange={(e) => setObservations(e.target.value)}
                    ></textarea>
                    <div className="flex justify-end">
                        <Button variant="primary" onClick={handleSaveObservations} disabled={isSavingObs}>
                            {isSavingObs ? 'Guardando...' : 'Guardar Observaciones'}
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default OrderDetailPage
