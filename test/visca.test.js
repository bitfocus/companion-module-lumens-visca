import assert from 'node:assert/strict'
import dgram from 'node:dgram'
import { once } from 'node:events'
import { test } from 'node:test'
import { LumensCamera } from '../src/visca.js'

test('sends numbered VISCA packets over UDP', async (t) => {
	const server = dgram.createSocket('udp4')
	server.bind(0, '127.0.0.1')
	await once(server, 'listening')
	const received = []
	const statuses = []
	server.on('message', (m) => received.push(m.toString('hex')))

	const camera = new LumensCamera(
		{ host: '127.0.0.1', port: server.address().port, address: 0x81 },
		{ onStatus: (status) => statuses.push(status), onLog: () => {} },
	)
	t.after(() => {
		camera.destroy()
		server.close()
	})
	camera.run('powerOn', {})
	camera.run('upLeft', { panSpeed: 24, tiltSpeed: '5' })
	camera.run('recallPset', { val: 16 })
	while (received.length < 5) await once(server, 'message')

	assert.deepEqual(received, [
		'0200000100000000' + '01',
		'0100000400000001' + '883001ff',
		'0100000600000002' + '8101040002ff',
		'0100000900000003' + '8101060118050101ff',
		'0100000700000004' + '8101043f0210ff',
	])
	assert.equal(statuses.at(-1), 'ok')
})
