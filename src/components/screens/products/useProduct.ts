import { useQuery } from '@tanstack/react-query'
import { useTypedRoute } from 'app/hooks/useTypedRoute'
import { productsService } from 'app/services/products/products.service'

export const useProduct = () => {
	const { params } = useTypedRoute<'Product'>()
	const { isLoading, data: product } = useQuery({
		queryKey: ['get product by slug', params.slug],
		queryFn: () => productsService.getBySlug(params.slug)
	})
	return { product, isLoading }
}
