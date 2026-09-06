import { sqliteTable, text, integer, index } from 'drizzle-orm/sqlite-core';
export const attempts = sqliteTable(
  'attempts',
  {
    id: text('id').primaryKey(),
    owner: text('owner').notNull(),
    lesson: text('lesson').notNull(),
    setup: text('setup').notNull(),
    prediction: text('prediction').notNull(),
    change: text('change').notNull(),
    result: text('result').notNull(),
    next: text('next').notNull(),
    createdAt: text('created_at').notNull(),
  },
  (t) => [
    index('idx_attempts_owner_lesson_date').on(t.owner, t.lesson, t.createdAt),
  ],
);
export const evidence = sqliteTable(
  'evidence',
  {
    id: text('id').primaryKey(),
    owner: text('owner').notNull(),
    attemptId: text('attempt_id')
      .notNull()
      .references(() => attempts.id),
    objectKey: text('object_key').notNull(),
    filename: text('filename').notNull(),
    contentType: text('content_type').notNull(),
    size: integer('size').notNull(),
    createdAt: text('created_at').notNull(),
  },
  (t) => [index('idx_evidence_owner_attempt').on(t.owner, t.attemptId)],
);
