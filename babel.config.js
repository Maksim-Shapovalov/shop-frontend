const nativewind = require('nativewind/babel')

module.exports = function (api) {
	api.cache(true)
	const nativewindConfig = typeof nativewind === 'function' ? nativewind() : nativewind
	return {
		presets: [['babel-preset-expo', { jsxImportSource: 'nativewind' }]],
		plugins: [...(nativewindConfig.plugins || []), ['inline-dotenv']],
	}
}
