const HEX_OPTIONS = ['panSpeed', 'tiltSpeed', 'speed', 'val']

// Companion counts how many of these have run, so only ever append to this list
export const UpgradeScripts = [
	// 2.0.0: speeds and preset numbers were hex strings, and the port was text
	(_context, { config, actions }) => {
		const result = { updatedConfig: null, updatedSecrets: null, updatedActions: [], updatedFeedbacks: [] }
		if (typeof config?.port === 'string') {
			config.port = Number(config.port) || 52381
			result.updatedConfig = config
		}
		for (const action of actions) {
			let changed = false
			for (const id of HEX_OPTIONS) {
				const option = action.options[id]
				if (!option || option.isExpression || typeof option.value !== 'string') continue
				const value = parseInt(option.value, 16)
				if (Number.isNaN(value)) continue
				option.value = value
				changed = true
			}
			if (changed) result.updatedActions.push(action)
		}
		return result
	},
]
