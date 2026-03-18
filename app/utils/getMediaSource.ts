import { SERVER_URL } from 'app/config/api.config'

export const getMediaSource = (path: string) => {
	const isFullUrl = path.startsWith('http://') || path.startsWith('https://')
	return {
		uri: isFullUrl ? path : `${SERVER_URL}/${path}`,
	}
}
