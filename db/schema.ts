import {
  sqliteTable,
  text,
  integer,
  index,
  primaryKey,
} from 'drizzle-orm/sqlite-core';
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
    pathActionId: text('path_action_id'),
    createdAt: text('created_at').notNull(),
  },
  (t) => [
    index('idx_attempts_owner_lesson_date').on(t.owner, t.lesson, t.createdAt),
  ],
);

export const practicePathSettings = sqliteTable(
  'practice_path_settings',
  {
    owner: text('owner').notNull(),
    subject: text('subject').notNull(),
    pace: text('pace').notNull().default('standard'),
    updatedAt: text('updated_at').notNull(),
  },
  (t) => [primaryKey({ columns: [t.owner, t.subject] })],
);

export const practiceActionStates = sqliteTable(
  'practice_action_states',
  {
    owner: text('owner').notNull(),
    subject: text('subject').notNull(),
    actionId: text('action_id').notNull(),
    status: text('status').notNull(),
    reflection: text('reflection').notNull().default(''),
    updatedAt: text('updated_at').notNull(),
  },
  (t) => [
    primaryKey({ columns: [t.owner, t.subject, t.actionId] }),
    index('idx_practice_states_owner_subject').on(t.owner, t.subject),
  ],
);

export const practiceRepetitions = sqliteTable(
  'practice_repetitions',
  {
    id: text('id').primaryKey(),
    owner: text('owner').notNull(),
    subject: text('subject').notNull(),
    actionId: text('action_id').notNull(),
    createdAt: text('created_at').notNull(),
  },
  (t) => [
    index('idx_practice_repetitions_owner_subject_action_date').on(
      t.owner,
      t.subject,
      t.actionId,
      t.createdAt,
    ),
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
