CREATE TABLE `practice_action_states` (
	`owner` text NOT NULL,
	`subject` text NOT NULL,
	`action_id` text NOT NULL,
	`status` text NOT NULL,
	`reflection` text DEFAULT '' NOT NULL,
	`updated_at` text NOT NULL,
	PRIMARY KEY(`owner`, `subject`, `action_id`)
);
--> statement-breakpoint
CREATE INDEX `idx_practice_states_owner_subject` ON `practice_action_states` (`owner`,`subject`);--> statement-breakpoint
CREATE TABLE `practice_path_settings` (
	`owner` text NOT NULL,
	`subject` text NOT NULL,
	`pace` text DEFAULT 'standard' NOT NULL,
	`updated_at` text NOT NULL,
	PRIMARY KEY(`owner`, `subject`)
);
--> statement-breakpoint
CREATE TABLE `practice_repetitions` (
	`id` text PRIMARY KEY NOT NULL,
	`owner` text NOT NULL,
	`subject` text NOT NULL,
	`action_id` text NOT NULL,
	`created_at` text NOT NULL
);
--> statement-breakpoint
CREATE INDEX `idx_practice_repetitions_owner_subject_action_date` ON `practice_repetitions` (`owner`,`subject`,`action_id`,`created_at`);--> statement-breakpoint
ALTER TABLE `attempts` ADD `path_action_id` text;