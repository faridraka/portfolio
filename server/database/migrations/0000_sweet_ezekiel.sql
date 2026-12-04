CREATE TABLE "analytics_visits" (
	"id" bigserial PRIMARY KEY NOT NULL,
	"path" varchar(512) NOT NULL,
	"referrer" varchar(512),
	"device" varchar(16) DEFAULT 'desktop' NOT NULL,
	"browser" varchar(32),
	"visitor_hash" varchar(64) NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE INDEX "analytics_visits_created_at_idx" ON "analytics_visits" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "analytics_visits_path_idx" ON "analytics_visits" USING btree ("path");--> statement-breakpoint
CREATE INDEX "analytics_visits_visitor_idx" ON "analytics_visits" USING btree ("visitor_hash");