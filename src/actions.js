import { BOX, getPresetNumbers, PAN_TILT_SPEEDS, PTZ, TRACKING, ZOOM_FOCUS_SPEEDS } from './choices.js'

const PAN_TILT_OPTIONS = [
	{ type: 'dropdown', id: 'panSpeed', label: 'Pan Speed Setting', default: 12, choices: PAN_TILT_SPEEDS },
	{ type: 'dropdown', id: 'tiltSpeed', label: 'Tilt Speed Setting', default: 12, choices: PAN_TILT_SPEEDS },
]
const SPEED_OPTIONS = [
	{ type: 'dropdown', id: 'speed', label: 'Speed Setting', default: 3, choices: ZOOM_FOCUS_SPEEDS },
]

/** @param {import('./main.js').default} self */
export function getActions(self, product) {
	const presets = getPresetNumbers(product).map((n) => ({ id: n, label: `Preset ${n}` }))
	const presetOptions = [{ type: 'dropdown', id: 'val', label: 'Preset Nr.', default: presets[0].id, choices: presets }]

	// Action id: name, options, and the camera types without it
	const definitions = {
		powerOn: ['Power On'],
		powerOff: ['Power Off'],
		menuOnOff: ['Menu On/Off Toggle'],
		menuEnter: ['Menu Enter'],
		menuUp: ['Menu Up'],
		menuDown: ['Menu Down'],
		menuLeft: ['Menu Left'],
		menuRight: ['Menu Right'],
		tallyModeRed: ['Tally Mode - Red', [], [TRACKING]],
		tallyModeGreen: ['Tally Mode - Green', [], [BOX, TRACKING]],
		tallyModeYellow: ['Tally Mode - Yellow', [], [BOX, TRACKING]],
		tallyLampOn: ['Tally Lamp On', [], [TRACKING]],
		tallyLampOff: ['Tally Lamp Off', [], [TRACKING]],

		up: ['Tilt Up', PAN_TILT_OPTIONS, [BOX]],
		down: ['Tilt Down', PAN_TILT_OPTIONS, [BOX]],
		left: ['Pan Left', PAN_TILT_OPTIONS, [BOX]],
		right: ['Pan Right', PAN_TILT_OPTIONS, [BOX]],
		upLeft: ['Pan/Tilt Up Left', PAN_TILT_OPTIONS, [BOX]],
		upRight: ['Pan/Tilt Up Right', PAN_TILT_OPTIONS, [BOX]],
		downLeft: ['Pan/Tilt Down Left', PAN_TILT_OPTIONS, [BOX]],
		downRight: ['Pan/Tilt Down Right', PAN_TILT_OPTIONS, [BOX]],
		stop: ['Pan/Tilt Stop', [], [BOX]],
		home: ['Pan/Tilt Home', [], [BOX]],
		reset: ['Pan/Tilt Reset', [], [BOX]],

		zoomS: ['Zoom Stop'],
		zoomI: ['Zoom In', SPEED_OPTIONS],
		zoomO: ['Zoom Out', SPEED_OPTIONS],
		focusS: ['Focus Stop'],
		focusF: ['Focus Far', SPEED_OPTIONS],
		focusN: ['Focus Near', SPEED_OPTIONS],
		focusM_AF: ['Auto Focus Mode'],
		focusM_MF: ['Manual Focus Mode'],
		focusOpaf: ['One Push Auto Focus'],

		expModeAuto: ['Exposure Mode - Auto'],
		expModeManu: ['Exposure Mode - Manual'],
		expModeShutterPri: ['Exposure Mode - Shutter Priority'],
		expModeIrisPri: ['Exposure Mode - Iris Priority'],
		shutU: ['Shutter Up'],
		shutD: ['Shutter Down'],
		irisU: ['Iris Up'],
		irisD: ['Iris Down'],
		gainU: ['Gain Up'],
		gainD: ['Gain Down'],
		expCompOn: ['Exposure Compensation On'],
		expCompOff: ['Exposure Compensation Off'],
		expCompUp: ['Exposure Compensation Up'],
		expCompDown: ['Exposure Compensation Down'],
		backLightOn: ['Backlight On'],
		backLightOff: ['Backlight Off'],

		wbModeAuto: ['White Balance Mode - Auto'],
		wbModeOnePush: ['White Balance Mode - One Push'],
		wbModeManual: ['White Balance Mode - Manual'],
		onePushWB: ['One Push White Balance'],
		wbRGainU: ['White Balance Red Gain Up'],
		wbRGainD: ['White Balance Red Gain Down'],
		wbBGainU: ['White Balance Blue Gain Up'],
		wbBGainD: ['White Balance Blue Gain Down'],

		imageModeDefault: ['Image Mode - Default'],
		imageModeCustom: ['Image Mode - Custom'],
		brightU: ['Brightness Up'],
		brightD: ['Brightness Down'],
		sharpU: ['Sharpness Up'],
		sharpD: ['Sharpness Down'],

		savePset: ['Save Preset', presetOptions],
		recallPset: ['Recall Preset', presetOptions],

		mirrorOn: ['Mirror On'],
		mirrorOff: ['Mirror Off'],
		flipOn: ['Flip On'],
		flipOff: ['Flip Off'],
		mirrorFlipOn: ['Mirror + Flip On', [], [TRACKING]],
		mirrorFlipOff: ['Mirror + Flip Off', [], [TRACKING]],

		autoTrackingOn: ['Auto Tracking On', [], [PTZ, BOX]],
		autoTrackingOff: ['Auto Tracking Off', [], [PTZ, BOX]],
	}

	const actions = {}
	for (const [id, [name, options = [], unsupported = []]] of Object.entries(definitions)) {
		if (unsupported.includes(product)) continue
		actions[id] = { name, options, callback: ({ options }) => self.camera?.run(id, options) }
	}
	return actions
}
