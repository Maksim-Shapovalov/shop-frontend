import { useQuery } from '@tanstack/react-query'
import { productsService } from 'app/services/products/products.service'

export const useGetAllProducts = () => {
	const { data: products, isLoading } = useQuery({
		queryKey: ['get all products'],
		queryFn: () => productsService.getAll(),
		select: data => data
	})
	return { products, isLoading }
}
