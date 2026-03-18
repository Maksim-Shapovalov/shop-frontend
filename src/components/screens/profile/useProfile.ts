import { useQuery } from '@tanstack/react-query'
import { UsersService } from 'app/services/users/users.service'

export const useProfile = () => {
	const { data: profile } = useQuery({
		queryKey: ['get profile'],
		queryFn: () => UsersService.getMe()
	})

	return { profile }
}
