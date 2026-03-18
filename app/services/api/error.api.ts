export const errorCatch = (error: any): string => {
	if (error?.response?.data?.message) {
		const msg = error.response.data.message
		return Array.isArray(msg) ? msg[0] : msg
	}
	if (error instanceof Error) return error.message
	return String(error ?? 'Unknown error')
}
