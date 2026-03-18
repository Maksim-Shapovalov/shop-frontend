import { useQuery } from '@tanstack/react-query'
import { productsService } from 'app/services/products/products.service'
import { useSearchForm } from './useSearchForm'

export const useSearch = () => {
	const { searchTerm, debouncedSearchTerm, control } = useSearchForm()
	const { data: products, isLoading } = useQuery({
		queryKey: ['search products', debouncedSearchTerm],
		queryFn: () => productsService.getAll(debouncedSearchTerm),
		enabled: !!debouncedSearchTerm
	})
	return { products, isLoading, control, searchTerm }
}
