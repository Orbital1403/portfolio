import assert from 'node:assert/strict'
import { createHash, webcrypto } from 'node:crypto'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import vm from 'node:vm'

const root = new URL('../public/demos/praonica/', import.meta.url)
const storage = new Map()
const context = vm.createContext({ Date, Intl, JSON, crypto: webcrypto, localStorage: { getItem: k => storage.get(k) || null, setItem: (k, v) => storage.set(k, v) } })
for (const file of ['reservation-core.js', 'reservations.js'])vm.runInContext(readFileSync(new URL(file, root), 'utf8'), context)
test('HR and EN entries load versioned calendar assets before the demo app', () => {
  for (const [file, prefix, app] of [['index.html', './', 'app.js'], ['hr/index.html', '../', 'app-hr.js']]) {
    const html = readFileSync(new URL(file, root), 'utf8')
    assert.match(html, /<section id="reservations" hidden><\/section>/)
    assert.ok(html.indexOf('reservations.js') < html.indexOf(app))
    for (const name of ['reservation-core.js', 'reservations.js', 'reservations.css']) {
      const hash = createHash('sha256').update(readFileSync(new URL(name, root))).digest('hex').slice(0, 12)
      assert.ok(html.includes(`${prefix + name}?v=${hash}`))
    }
  }
})
test('demo persists a booking across language entries and can cancel it without changing other demo data', async () => {
  const devices = ['demo-washer-4', 'demo-washer-2', 'demo-dryer-1'].map(id => ({ id, name: id }))
  const api = context.LaundryBookings.demoAdapter(() => devices, 'demo-washer-4')
  await api.read()
  const start = Math.ceil((Date.now() / 1000 + 3600) / 900) * 900
  const body = { operation: 'reserve', machine_id: 'demo-washer-4', request_id: '30000000-0000-4000-8000-000000000001', starts_at: start, ends_at: start + 5400 }
  assert.equal((await api.write(body)).status, 'accepted')
  assert.equal((await api.write(body)).status, 'duplicate')
  const otherLanguage = context.LaundryBookings.demoAdapter(() => devices, 'demo-washer-4')
  assert.equal((await otherLanguage.read()).mine.length, 1)
  await assert.rejects(api.write({ ...body, request_id: '30000000-0000-4000-8000-000000000002', starts_at: start + 7200, ends_at: start + 10800 }), e => e.status === 409)
  await api.write({ operation: 'cancel', machine_id: body.machine_id, reservation_id: body.request_id })
  assert.equal((await otherLanguage.read()).mine.length, 0)
})
test('demo uses the app booking protocol: 30 min to 4 h in 15 min steps', () => {
  const core = context.LaundryReservationCore
  assert.equal(core.MIN_DURATION, 1800)
  assert.equal(core.MAX_DURATION, 14400)
  assert.equal(core.STEP, 900)
  assert.equal(core.DURATIONS, undefined)
  const start = 1797235200
  const request = minutes => ({ operation: 'reserve', machine_id: 'sim-washer-4', request_id: '30000000-0000-4000-8000-000000000010', starts_at: start, ends_at: start + minutes * 60 })
  for (const minutes of [30, 45, 60, 135, 240]) assert.equal(core.validRequest(request(minutes)), true, `${minutes} min`)
  for (const minutes of [15, 50, 255, 300]) assert.equal(core.validRequest(request(minutes)), false, `${minutes} min`)
})
test('demo reschedules, blocks overlaps and accepts a booking across midnight', async () => {
  storage.clear()
  const devices = ['sim-washer-4', 'sim-washer-2', 'sim-dryer-1'].map(id => ({ id, name: id }))
  const api = context.LaundryBookings.demoAdapter(() => devices, 'sim-washer-4')
  const seeded = (await api.read('sim-washer-2')).reservations[0]
  const id = n => `30000000-0000-4000-8000-${String(n).padStart(12, '0')}`
  // Overlapping the seeded booking of another resident is refused.
  await assert.rejects(api.write({ operation: 'reserve', machine_id: 'sim-washer-2', request_id: id(20), starts_at: seeded.starts_at - 900, ends_at: seeded.starts_at + 900 }), e => e.status === 409)
  // Tomorrow 23:00 to 01:00 in Brussels time.
  const clock = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Brussels', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
  let late = Math.ceil(Date.now() / 1000 / 900) * 900 + 4 * 3600
  while (clock.format(new Date(late * 1000)) !== '23:00') late += 900
  assert.equal((await api.write({ operation: 'reserve', machine_id: 'sim-washer-4', request_id: id(21), starts_at: late, ends_at: late + 7200 })).status, 'accepted')
  // A second booking on the same appliance is refused; moving the first one to 4 hours is allowed.
  await assert.rejects(api.write({ operation: 'reserve', machine_id: 'sim-washer-4', request_id: id(22), starts_at: late + 86400, ends_at: late + 86400 + 1800 }), e => e.status === 409)
  const moved = await api.write({ operation: 'reschedule', machine_id: 'sim-washer-4', reservation_id: id(21), request_id: id(23), starts_at: late - 7200, ends_at: late - 7200 + 14400 })
  assert.equal(moved.status, 'accepted')
  const mine = (await api.read()).mine
  assert.equal(mine.length, 1)
  assert.equal(mine[0].ends_at - mine[0].starts_at, 14400)
  await assert.rejects(api.write({ operation: 'reschedule', machine_id: 'sim-washer-4', reservation_id: id(23), request_id: id(24), starts_at: late, ends_at: late + 14400 + 900 }), e => e.status === 400)
})
