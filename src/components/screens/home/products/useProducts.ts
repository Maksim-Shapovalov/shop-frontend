import { useQuery } from '@tanstack/react-query'
import { productsService } from 'app/services/products/products.service'

export const useProducts = () => {
	const { data: products, isLoading } = useQuery({
		queryKey: ['get products'],
		queryFn: () => productsService.getAll(),
		select: data => data.slice(0, 4)
	})
	return { products, isLoading }
}
