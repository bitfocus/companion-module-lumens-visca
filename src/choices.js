// Companion stores the product picked in the "Add connection" list in config.product, using the names from the manifest
export const PTZ = 'PTZ Camera'
export const BOX = 'Box Camera'
export const TRACKING = 'Tracking Camera'

const range = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => from + i)

// Tracking cameras use these presets for their own functions
const TRACKING_RESERVED = [0, 1, 5, 6, 7, 8, 80, 81, 95, 96, 99, 121, 122, 123]

export const getPresetNumbers = (product, max = 127) =>
	range(0, max).filter((n) => product !== TRACKING || !TRACKING_RESERVED.includes(n))

const speeds = (max) =>
	range(1, max)
		.reverse()
		.map((n) => ({
			id: n,
			label: `Speed ${String(n).padStart(2, '0')}${n === max ? ' (Fast)' : n === 1 ? ' (Slow)' : ''}`,
		}))

export const PAN_TILT_SPEEDS = speeds(24)
export const ZOOM_FOCUS_SPEEDS = speeds(7)
