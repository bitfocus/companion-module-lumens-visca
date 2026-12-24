import { combineRgb } from '@companion-module/base'
import { getPresetNumbers } from './choices.js'
import { ARROWS } from './images.js'

const STYLE = { color: combineRgb(255, 255, 255), bgcolor: combineRgb(0, 0, 0) }

const action = (actionId, options = {}) => ({ actionId, options })
// Gives the camera time to change mode before the next command
const after = (first, second) => [action(first), { ...second, delay: 50 }]

const button = (name, text, size, down, up = [], extra) => ({
	type: 'simple',
	name,
	style: { ...STYLE, text, size },
	steps: [{ down: [down].flat(), up: [up].flat() }],
	feedbacks: [],
	...extra,
})

const arrow = (name, id) => {
	const preset = button(name, '', 18, action(id, { panSpeed: 12, tiltSpeed: 12 }), action('stop'))
	Object.assign(preset.style, { png64: ARROWS[id], pngalignment: 'center:center' })
	return preset
}

const presetTemplate = (name, text, actionId) =>
	button(
		name,
		`${text}\nPSET\n$(local:preset)`,
		14,
		action(actionId, { val: { isExpression: true, value: '$(local:preset)' } }),
		[],
		{
			localVariables: [{ variableType: 'simple', variableName: 'preset', startupValue: 1 }],
		},
	)

const SECTIONS = [
	{
		id: 'system',
		name: 'System',
		presets: {
			powerOn: button('Power On', 'Power\nON', 18, action('powerOn')),
			powerOff: button('Power Off', 'Power\nOFF', 18, action('powerOff')),
			tallyOff: button('Tally Off', 'Tally\nOFF', 18, action('tallyLampOff')),
			tallyRed: button('Tally Mode - Red', 'Tally\nRed ON', 18, after('tallyLampOn', action('tallyModeRed'))),
			tallyGreen: button('Tally Mode - Green', 'Tally\nGreen ON', 14, after('tallyLampOn', action('tallyModeGreen'))),
		},
	},
	{
		id: 'panTilt',
		name: 'Pan/Tilt',
		presets: {
			up: arrow('Up', 'up'),
			down: arrow('Down', 'down'),
			left: arrow('Left', 'left'),
			right: arrow('Right', 'right'),
			upLeft: arrow('Up Left', 'upLeft'),
			upRight: arrow('Up Right', 'upRight'),
			downLeft: arrow('Down Left', 'downLeft'),
			downRight: arrow('Down Right', 'downRight'),
			home: button('Home', 'HOME', 18, action('home')),
		},
	},
	{
		id: 'lens',
		name: 'Lens',
		presets: {
			zoomIn: button('Zoom In', 'ZOOM\nIN', 18, action('zoomI', { speed: 3 }), action('zoomS')),
			zoomOut: button('Zoom Out', 'ZOOM\nOUT', 18, action('zoomO', { speed: 3 }), action('zoomS')),
			focusFar: button(
				'Focus Far',
				'FOCUS\nFAR',
				18,
				after('focusM_MF', action('focusF', { speed: 1 })),
				action('focusS'),
			),
			focusNear: button(
				'Focus Near',
				'FOCUS\nNEAR',
				18,
				after('focusM_MF', action('focusN', { speed: 1 })),
				action('focusS'),
			),
			autoFocus: button('Auto Focus', 'AUTO\nFOCUS', 18, action('focusM_AF')),
			onePushFocus: button('One Push Auto Focus', 'One Push\nAF', 14, after('focusM_MF', action('focusOpaf'))),
		},
	},
	{
		id: 'exposure',
		name: 'Exposure',
		presets: {
			exposureAuto: button('Exposure Full Auto', 'Expos.\nAuto', 18, action('expModeAuto')),
			exposureManual: button('Exposure Manual', 'Expos.\nManual', 18, action('expModeManu')),
			shutterPriority: button('Exposure Shutter Priority', 'Shutter\nPri.', 18, action('expModeShutterPri')),
			irisPriority: button('Exposure Iris Priority', 'Iris\nPri.', 18, action('expModeIrisPri')),
			shutterUp: button('Shutter Up', 'Shutter\nUP', 18, action('shutU')),
			shutterDown: button('Shutter Down', 'Shutter\nDOWN', 18, action('shutD')),
			irisUp: button('Iris Up', 'IRIS\nUP', 18, action('irisU')),
			irisDown: button('Iris Down', 'IRIS\nDOWN', 18, action('irisD')),
			gainUp: button('Gain Up', 'GAIN\nUP', 18, after('expModeManu', action('gainU'))),
			gainDown: button('Gain Down', 'GAIN\nDOWN', 18, after('expModeManu', action('gainD'))),
		},
	},
	{
		id: 'whiteBalance',
		name: 'White Balance',
		presets: {
			wbAuto: button('White Balance - Auto', 'WB\nAuto', 18, action('wbModeAuto')),
			wbOnePush: button('White Balance - One Push', 'One Push\nWB', 14, after('wbModeOnePush', action('onePushWB'))),
			redGainUp: button('Red Gain Up', 'R Gain\nUP', 18, after('wbModeManual', action('wbRGainU'))),
			redGainDown: button('Red Gain Down', 'R Gain\nDOWN', 18, after('wbModeManual', action('wbRGainD'))),
			blueGainUp: button('Blue Gain Up', 'B Gain\nUP', 18, after('wbModeManual', action('wbBGainU'))),
			blueGainDown: button('Blue Gain Down', 'B Gain\nDOWN', 18, after('wbModeManual', action('wbBGainD'))),
		},
	},
	{
		id: 'image',
		name: 'Image',
		presets: {
			imageDefault: button('Image Mode - Default', 'Default\nImage', 18, action('imageModeDefault')),
			brightnessUp: button('Brightness Up', 'Brightness\nUP', 14, after('imageModeCustom', action('brightU'))),
			brightnessDown: button('Brightness Down', 'Brightness\nDOWN', 14, after('imageModeCustom', action('brightD'))),
			sharpnessUp: button('Sharpness Up', 'Sharpness\nUP', 14, action('sharpU')),
			sharpnessDown: button('Sharpness Down', 'Sharpness\nDOWN', 14, action('sharpD')),
		},
	},
	{
		id: 'digitalEffect',
		name: 'Mirror and Flip',
		presets: {
			mirrorOn: button('Mirror On', 'MIRROR\nON', 14, action('mirrorOn')),
			mirrorOff: button('Mirror Off', 'MIRROR\nOFF', 14, action('mirrorOff')),
			flipOn: button('Flip On', 'FLIP\nON', 18, action('flipOn')),
			flipOff: button('Flip Off', 'FLIP\nOFF', 18, action('flipOff')),
			mirrorFlipOn: button('Mirror + Flip On', 'MIRROR\nFLIP\nON', 14, action('mirrorFlipOn')),
			mirrorFlipOff: button('Mirror + Flip Off', 'MIRROR\nFLIP\nOFF', 14, action('mirrorFlipOff')),
		},
	},
	{
		id: 'autoTracking',
		name: 'Auto Tracking',
		presets: {
			trackingOn: button('Auto Tracking On', 'Tracking\nON', 14, action('autoTrackingOn')),
			trackingOff: button('Auto Tracking Off', 'Tracking\nOFF', 14, action('autoTrackingOff')),
		},
	},
]

/** Presets that need an action the camera type doesn't have are left out */
export function getPresets(actions, product) {
	const isSupported = (preset) =>
		preset.steps.every(({ down, up }) => [...down, ...up].every((a) => a.actionId in actions))
	const structure = []
	const presets = {
		recallPreset: presetTemplate('Recall Preset', 'Recall', 'recallPset'),
		savePreset: presetTemplate('Save Preset', 'SAVE', 'savePset'),
	}

	for (const section of SECTIONS) {
		const supported = Object.entries(section.presets).filter(([, preset]) => isSupported(preset))
		if (!supported.length) continue
		Object.assign(presets, Object.fromEntries(supported))
		structure.push({ id: section.id, name: section.name, definitions: supported.map(([id]) => id) })
	}

	const numbers = getPresetNumbers(product, 32).filter((n) => n > 0)
	const template = (presetId, name) => ({
		id: presetId,
		name,
		type: 'template',
		presetId,
		templateVariableName: 'preset',
		templateValues: numbers.map((n) => ({ name: `${name} ${n}`, value: n })),
	})
	structure.push({
		id: 'cameraPresets',
		name: 'Camera presets',
		definitions: [template('recallPreset', 'Recall Preset'), template('savePreset', 'Save Preset')],
	})
	return { structure, presets }
}
