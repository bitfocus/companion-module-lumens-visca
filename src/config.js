import { BOX, PTZ, TRACKING } from './choices.js'

export const DEFAULT_PORT = 52381
export const DEFAULT_ADDRESS = '129'

export function getConfigFields() {
	return [
		{
			type: 'textinput',
			id: 'host',
			label: 'Camera IP address',
			width: 6,
			default: '',
			minLength: 1,
		},
		{
			type: 'number',
			id: 'port',
			label: 'Port',
			description: 'The camera default is 52381',
			width: 6,
			default: DEFAULT_PORT,
			min: 1,
			max: 65535,
		},
		{
			type: 'dropdown',
			id: 'id',
			label: 'Camera address',
			description: 'The camera default is 1',
			width: 6,
			default: DEFAULT_ADDRESS,
			choices: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => ({ id: String(0x80 + n), label: `id ${n}` })),
		},
		{
			type: 'dropdown',
			id: 'product',
			label: 'Camera type',
			description: 'Hides the actions and presets that this type does not support',
			width: 6,
			default: '',
			choices: [
				{ id: '', label: 'Other (show everything)' },
				...[PTZ, BOX, TRACKING].map((name) => ({ id: name, label: name })),
			],
		},
	]
}
