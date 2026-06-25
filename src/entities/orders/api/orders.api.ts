import { apiClient } from '../../../shared/api/apiClient';
import type { MedicalOrderPagination, MedicalOrderRead, NotificationRead } from '../order.types';

export const fetchOrders = () => {
    return apiClient.get<MedicalOrderPagination>('/orders?limit=100');
}

export const fetchOrderById = (id: number) => {
    return apiClient.get<MedicalOrderRead>(`/orders/${id}`);
}

export const fetchNotifications = () => {
    return apiClient.get<NotificationRead[]>('/orders/notifications');
}
