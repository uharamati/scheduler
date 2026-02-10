import express from 'express'
import cors from 'cors'
import Database from 'better-sqlite3'
import { nanoid } from 'nanoid'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const db = new Database(join(__dirname, 'scheduler.db'))

// Enable WAL mode for better concurrent reads
db.pragma('journal_mode = WAL')

// Create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS polls (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    duration INTEGER DEFAULT 60,
    organizer_timezone TEXT DEFAULT 'UTC',
    created_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS time_slots (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    poll_id TEXT NOT NULL,
    date TEXT NOT NULL,
    start_time TEXT NOT NULL,
    end_time TEXT,
    sort_order INTEGER DEFAULT 0,
    FOREIGN KEY (poll_id) REFERENCES polls(id)
  );

  CREATE TABLE IF NOT EXISTS responses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    poll_id TEXT NOT NULL,
    participant_name TEXT NOT NULL,
    created_at TEXT DEFAULT (datetime('now')),
    FOREIGN KEY (poll_id) REFERENCES polls(id)
  );

  CREATE TABLE IF NOT EXISTS response_slots (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    response_id INTEGER NOT NULL,
    slot_id INTEGER NOT NULL,
    FOREIGN KEY (response_id) REFERENCES responses(id),
    FOREIGN KEY (slot_id) REFERENCES time_slots(id)
  );
`)

// Migration: add duration column if missing
try {
  db.exec('ALTER TABLE polls ADD COLUMN duration INTEGER DEFAULT 60')
} catch {
  // Column already exists
}

// Migration: add organizer_timezone column if missing
try {
  db.exec("ALTER TABLE polls ADD COLUMN organizer_timezone TEXT DEFAULT 'UTC'")
} catch {
  // Column already exists
}

const app = express()
app.use(cors())
app.use(express.json())

// Create a poll
app.post('/api/polls', (req, res) => {
  const { title, description, duration, timeSlots, organizerTimezone } = req.body

  if (!title || !title.trim()) {
    return res.status(400).json({ error: 'Title is required' })
  }
  if (!timeSlots || !timeSlots.length) {
    return res.status(400).json({ error: 'At least one time slot is required' })
  }

  const id = nanoid(10)

  const insertPoll = db.prepare(
    'INSERT INTO polls (id, title, description, duration, organizer_timezone) VALUES (?, ?, ?, ?, ?)'
  )
  const insertSlot = db.prepare(
    'INSERT INTO time_slots (poll_id, date, start_time, end_time, sort_order) VALUES (?, ?, ?, ?, ?)'
  )

  const transaction = db.transaction(() => {
    insertPoll.run(id, title.trim(), description?.trim() || null, duration || 60, organizerTimezone || 'UTC')
    timeSlots.forEach((slot, i) => {
      insertSlot.run(id, slot.date, slot.startTime, slot.endTime || null, i)
    })
  })

  transaction()
  res.status(201).json({ id })
})

// Get a poll with its time slots and responses
app.get('/api/polls/:id', (req, res) => {
  const poll = db.prepare('SELECT * FROM polls WHERE id = ?').get(req.params.id)
  if (!poll) {
    return res.status(404).json({ error: 'Poll not found' })
  }

  const timeSlots = db.prepare(
    'SELECT * FROM time_slots WHERE poll_id = ? ORDER BY sort_order'
  ).all(req.params.id)

  const responses = db.prepare(
    'SELECT * FROM responses WHERE poll_id = ? ORDER BY created_at'
  ).all(req.params.id)

  const responseSlots = db.prepare(`
    SELECT rs.response_id, rs.slot_id
    FROM response_slots rs
    JOIN responses r ON r.id = rs.response_id
    WHERE r.poll_id = ?
  `).all(req.params.id)

  // Group selected slots by response
  const slotsByResponse = {}
  responseSlots.forEach(({ response_id, slot_id }) => {
    if (!slotsByResponse[response_id]) slotsByResponse[response_id] = []
    slotsByResponse[response_id].push(slot_id)
  })

  const responsesWithSlots = responses.map(r => ({
    id: r.id,
    participantName: r.participant_name,
    selectedSlotIds: slotsByResponse[r.id] || [],
    createdAt: r.created_at
  }))

  res.json({
    id: poll.id,
    title: poll.title,
    description: poll.description,
    duration: poll.duration || 60,
    organizerTimezone: poll.organizer_timezone || 'UTC',
    createdAt: poll.created_at,
    timeSlots: timeSlots.map(s => ({
      id: s.id,
      date: s.date,
      startTime: s.start_time,
      endTime: s.end_time
    })),
    responses: responsesWithSlots
  })
})

// Submit a response
app.post('/api/polls/:id/responses', (req, res) => {
  const { participantName, selectedSlotIds } = req.body

  if (!participantName || !participantName.trim()) {
    return res.status(400).json({ error: 'Name is required' })
  }

  const poll = db.prepare('SELECT id FROM polls WHERE id = ?').get(req.params.id)
  if (!poll) {
    return res.status(404).json({ error: 'Poll not found' })
  }

  const insertResponse = db.prepare(
    'INSERT INTO responses (poll_id, participant_name) VALUES (?, ?)'
  )
  const insertSlot = db.prepare(
    'INSERT INTO response_slots (response_id, slot_id) VALUES (?, ?)'
  )

  const transaction = db.transaction(() => {
    const result = insertResponse.run(req.params.id, participantName.trim())
    const responseId = result.lastInsertRowid
    if (selectedSlotIds && selectedSlotIds.length) {
      selectedSlotIds.forEach(slotId => {
        insertSlot.run(responseId, slotId)
      })
    }
    return responseId
  })

  const responseId = transaction()
  res.status(201).json({ id: responseId })
})

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
