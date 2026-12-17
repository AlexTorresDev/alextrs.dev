export const isBlogEnabled = () => {
	const value = import.meta.env.PUBLIC_BLOG_ENABLED?.toLowerCase()
	return value !== 'false' && value !== '0'
}
