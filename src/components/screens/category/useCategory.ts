import { useQuery } from '@tanstack/react-query'
import { useTypedRoute } from 'app/hooks/useTypedRoute'
import { categoryService } from 'app/services/category/category.service'
import { productsService } from 'app/services/products/products.service'

export const useCategory = () => {
	const { params } = useTypedRoute<'Category'>()
	const { isLoading: isCategoryLoading, data: category } = useQuery({
		queryKey: ['get category by slug', params.slug],
		queryFn: () => categoryService.getBySlug(params.slug)
	})
	const categoryId = category?.id || ''
	const { isLoading: isProductLoading, data: product } = useQuery({
		queryKey: ['get products by category id', categoryId],
		queryFn: () => productsService.getByCategorySlug(params.slug),
		enabled: !!categoryId
	})

	return { category, product, isLoading: isCategoryLoading || isProductLoading }
}
