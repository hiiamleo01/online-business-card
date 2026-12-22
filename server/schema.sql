CREATE TABLE `bstar_cny_2027` (
	`account` text PRIMARY KEY NOT NULL,
	`code` text NOT NULL,
	`prize` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `bstar_cny_2027_code_unique` ON `bstar_cny_2027` (`code`);