CREATE SCHEMA "clubs";
--> statement-breakpoint
CREATE TYPE "public"."roles" AS ENUM('member', 'owner', 'admin');--> statement-breakpoint
CREATE TABLE "clubs"."clubs_members" (
	"user_id" integer NOT NULL,
	"club_id" integer NOT NULL,
);
--> statement-breakpoint
CREATE TABLE "clubs"."clubs" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "clubs"."clubs_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"name" varchar(255) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "clubs"."users" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "clubs"."users_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"name" varchar(255) NOT NULL,
	"password" varchar(255) NOT NULL,
	"age" integer NOT NULL,
	"email" varchar(255) NOT NULL,
	"role" "roles",
	CONSTRAINT "users_email_unique" UNIQUE("email")
);
--> statement-breakpoint
ALTER TABLE "clubs"."clubs_members" ADD CONSTRAINT "clubs_members_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "clubs"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "clubs"."clubs_members" ADD CONSTRAINT "clubs_members_club_id_clubs_id_fk" FOREIGN KEY ("club_id") REFERENCES "clubs"."clubs"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "club_user_index" ON "clubs"."clubs_members" USING btree ("user_id","club_id");