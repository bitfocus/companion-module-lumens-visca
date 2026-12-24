import assert from 'node:assert/strict'
import { test } from 'node:test'
import { UpgradeScripts } from '../src/upgrades.js'

const upgrade = (props) =>
	UpgradeScripts[0]({ currentConfig: {} }, { config: null, secrets: null, actions: [], ...props })
const action = (options) => ({ id: 'a', controlId: 'c', actionId: 'x', options })
const value = (v) => ({ isExpression: false, value: v })

test('hex speeds and presets become numbers', () => {
	const { updatedActions } = upgrade({
		actions: [action({ val: value('10') }), action({ panSpeed: value('C'), tiltSpeed: value('18') })],
	})
	assert.deepEqual(
		updatedActions.map((a) => a.options),
		[{ val: value(16) }, { panSpeed: value(12), tiltSpeed: value(24) }],
	)
})

test('numbers and expressions are left alone', () => {
	const { updatedActions } = upgrade({
		actions: [action({ val: value(16) }), action({ val: { isExpression: true, value: '10' } }), action({})],
	})
	assert.deepEqual(updatedActions, [])
})

test('only the port changes in the config', () => {
	const { updatedConfig } = upgrade({ config: { host: '10.0.0.1', port: '1259', id: '129', product: 'Box Camera' } })
	assert.deepEqual(updatedConfig, { host: '10.0.0.1', port: 1259, id: '129', product: 'Box Camera' })
	assert.equal(upgrade({ config: updatedConfig }).updatedConfig, null)
})
