CREATE TABLE `jwks` (
	`id` varchar(36) NOT NULL,
	`public_key` text NOT NULL,
	`private_key` text NOT NULL,
	`created_at` timestamp(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`expires_at` timestamp(3),
	`alg` text,
	`crv` text,
	CONSTRAINT `jwks_id` PRIMARY KEY(`id`)
);
