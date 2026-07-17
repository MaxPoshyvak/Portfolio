import { apiClient } from '@/lib/api-client';
import { ProductResponseDTO, CreateProductDTO } from '@my-app/types';

export class ProductService {
    static async getAll(): Promise<ProductResponseDTO[]> {
        return apiClient<ProductResponseDTO[]>('/products');
    }

    static async getById(id: string): Promise<ProductResponseDTO> {
        return apiClient<ProductResponseDTO>(`/products/${id}`);
    }

    static async create(dto: CreateProductDTO): Promise<ProductResponseDTO> {
        return apiClient<ProductResponseDTO>('/products', {
            method: 'POST',
            body: JSON.stringify(dto),
        });
    }
}
