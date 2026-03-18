import { useQuery } from '@tanstack/react-query'
import { categoryService } from 'app/services/category/category.service'

export const useGetAllCategories = () => {
	const { data: categories, isLoading } = useQuery({
		queryKey: ['get categories'],
		queryFn: () => categoryService.getAll(),
		select: data => data
	})
	return { categories, isLoading }
}
