import { InstanceBase, InstanceStatus } from '@companion-module/base'
import { getActions } from './actions.js'
import { DEFAULT_ADDRESS, DEFAULT_PORT, getConfigFields } from './config.js'
import { getPresets } from './presets.js'
import { UpgradeScripts } from './upgrades.js'
import { LumensCamera } from './visca.js'

export { UpgradeScripts }

export default class LumensInstance extends InstanceBase {
	/** @type {LumensCamera | undefined} */
	camera

	async init(config) {
		await this.configUpdated(config)
	}

	async configUpdated(config) {
		await this.destroy()

		const actions = getActions(this, config.product)
		this.setActionDefinitions(actions)
		const { structure, presets } = getPresets(actions, config.product)
		this.setPresetDefinitions(structure, presets)

		if (!config.host) {
			this.updateStatus(InstanceStatus.BadConfig, 'Enter the IP address of the camera')
			return
		}

		this.updateStatus(InstanceStatus.Connecting)
		this.camera = new LumensCamera(
			{
				host: config.host,
				port: config.port || DEFAULT_PORT,
				address: Number(config.id || DEFAULT_ADDRESS),
			},
			{
				onStatus: (status, message) => this.updateStatus(status, message),
				onLog: (level, message) => this.log(level, message),
			},
		)
	}

	async destroy() {
		this.camera?.destroy()
		this.camera = undefined
	}

	getConfigFields() {
		return getConfigFields()
	}
}
