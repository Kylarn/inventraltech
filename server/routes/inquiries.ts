import { Router } from 'express'
import { rateLimit } from 'express-rate-limit'
import { z } from 'zod'
import { pool } from '../db'

const router = Router()
const submissionLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { error: 'Too many messages were submitted. Please wait a little and try again.' },
})

const inquirySchema = z.object({
  kind: z.enum(['project', 'business']),
  name: z.string().trim().min(2).max(120),
  organisation: z.string().trim().max(180).optional().default(''),
  email: z.string().trim().email().max(254),
  topic: z.string().trim().max(120).optional().default(''),
  message: z.string().trim().min(10).max(5000),
  website: z.string().max(300).optional().default(''),
})

router.post('/', submissionLimit, async (req, res, next) => {
  const parsed = inquirySchema.safeParse(req.body)
  if (!parsed.success) {
    return res.status(400).json({ error: 'Check the form fields and try again.' })
  }

  const { website, ...inquiry } = parsed.data
  if (website) {
    return res.status(201).json({ ok: true })
  }

  try {
    await pool.execute(
      `INSERT INTO inquiries (kind, name, organisation, email, topic, message)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        inquiry.kind,
        inquiry.name,
        inquiry.organisation || null,
        inquiry.email.toLowerCase(),
        inquiry.topic || null,
        inquiry.message,
      ],
    )
    return res.status(201).json({ ok: true })
  } catch (error) {
    return next(error)
  }
})

export default router
