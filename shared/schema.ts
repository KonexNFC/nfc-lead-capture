import { pgTable, text, serial, integer, boolean, timestamp, jsonb, uniqueIndex, numeric } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { relations } from "drizzle-orm";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  resetToken: text("reset_token"),
  resetTokenExpiry: timestamp("reset_token_expiry"),
  isAdmin: boolean("is_admin").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export interface ProfileTile {
  id: string;
  title: string;
  subtitle?: string;
  url: string;
  iconUrl?: string;
  type: "link" | "pdf" | "menu" | "custom";
}

export interface ProfileReview {
  id: string;
  platform: string;
  url: string;
  label?: string;
}

export interface ProfileBranding {
  logoUrl?: string;
  coverUrl?: string;
  coverPosition?: "top" | "center" | "bottom";
  heroUrl?: string;
  heroVideoUrl?: string;
  primaryColor?: string;
  accentColor?: string;
  fontFamily?: string;
  selectedThemeId?: string;
  themeDraft?: string;
  themePublishedAt?: string;
  themeVariant?: string;
  themeCustomizations?: Record<string, string>;
  themeCustomizationsDraft?: Record<string, string>;
}

export interface ProfileTextOverrides {
  headline?: string;
  subheadline?: string;
  ctaLabel?: string;
  bioOverride?: string;
  locale?: string;
}

export interface ProfileModules {
  order?: string[];
  enabled?: Record<string, boolean>;
  tiles?: ProfileTile[];
  videoUrl?: string;
  videoObjectPath?: string;
  bookingUrl?: string;
  bookingLabel?: string;
  reviews?: ProfileReview[];
  address?: string;
  /** Thank-you email a visitor can ask for after sharing their details. On unless enabled is false. */
  thankYou?: { enabled?: boolean; message?: string };
}

export const profiles = pgTable("profiles", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  name: text("name").notNull(),
  title: text("title"),
  company: text("company"),
  bio: text("bio"),
  photoUrl: text("photo_url"),
  slug: text("slug").notNull().unique(),
  links: jsonb("links").$type<{
    phone?: string;
    whatsapp?: string;
    sms?: string;
    email?: string;
    linkedin?: string;
    website?: string;
    twitter?: string;
    x?: string;
    facebook?: string;
    instagram?: string;
    snapchat?: string;
    tiktok?: string;
    youtube?: string;
    github?: string;
  }>(),
  theme: text("theme").default("light"),
  views: integer("views").default(0),
  modules: jsonb("modules").$type<ProfileModules>(),
  branding: jsonb("branding").$type<ProfileBranding>(),
  textOverrides: jsonb("text_overrides").$type<ProfileTextOverrides>(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const leads = pgTable("leads", {
  id: serial("id").primaryKey(),
  profileId: integer("profile_id").notNull(),
  name: text("name").notNull(),
  email: text("email"),
  telephone: text("telephone"),
  whatsapp: text("whatsapp"),
  company: text("company"),
  note: text("note"),
  source: text("source").default("nfc"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const usersRelations = relations(users, ({ one }) => ({
  profile: one(profiles, {
    fields: [users.id],
    references: [profiles.userId],
  }),
}));

export const profilesRelations = relations(profiles, ({ one, many }) => ({
  user: one(users, {
    fields: [profiles.userId],
    references: [users.id],
  }),
  leads: many(leads),
}));

export const leadsRelations = relations(leads, ({ one }) => ({
  profile: one(profiles, {
    fields: [leads.profileId],
    references: [profiles.id],
  }),
}));

export const testimonials = pgTable("testimonials", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  name: text("name").notNull(),
  title: text("title"),
  quote: text("quote").notNull(),
  rating: integer("rating").notNull().default(5),
  status: text("status").notNull().default("pending"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const testimonialsRelations = relations(testimonials, ({ one }) => ({
  user: one(users, {
    fields: [testimonials.userId],
    references: [users.id],
  }),
}));

export const siteSettings = pgTable("site_settings", {
  id: serial("id").primaryKey(),
  key: text("key").notNull().unique(),
  value: text("value"),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type SiteSetting = typeof siteSettings.$inferSelect;
export type InsertSiteSetting = typeof siteSettings.$inferInsert;

export const cards = pgTable("cards", {
  id: serial("id").primaryKey(),
  cardCode: text("card_code").notNull().unique(),
  chipUid: text("chip_uid"),
  ownerId: integer("owner_id"),
  profileId: integer("profile_id"),
  productTier: text("product_tier").notNull().default("basic"),
  status: text("status").notNull().default("unassigned"),
  nickname: text("nickname"),
  tapCount: integer("tap_count").notNull().default(0),
  qrScanCount: integer("qr_scan_count").notNull().default(0),
  lastTapAt: timestamp("last_tap_at"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
  activatedAt: timestamp("activated_at"),
}, (table) => [
  uniqueIndex("cards_chip_uid_unique").on(table.chipUid),
]);

export const cardTapEvents = pgTable("card_tap_events", {
  id: serial("id").primaryKey(),
  cardId: integer("card_id").notNull(),
  ownerId: integer("owner_id"),
  eventType: text("event_type").notNull().default("nfc_tap"),
  userAgent: text("user_agent"),
  referer: text("referer"),
  ipAddress: text("ip_address"),
  country: text("country"),
  city: text("city"),
  destinationUrl: text("destination_url"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Unknown card taps — real cards tapped in the wild that aren't in the DB
export const unknownCardTaps = pgTable("unknown_card_taps", {
  id: serial("id").primaryKey(),
  cardCode: text("card_code").notNull().unique(),
  tapCount: integer("tap_count").notNull().default(1),
  firstTapAt: timestamp("first_tap_at").defaultNow(),
  lastTapAt: timestamp("last_tap_at").defaultNow(),
  lastUserAgent: text("last_user_agent"),
  lastIpAddress: text("last_ip_address"),
});

// Business quote requests (NFC products & team cards) from the public site
export const quoteRequests = pgTable("quote_requests", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  company: text("company").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  product: text("product").notNull(),
  quantityBand: text("quantity_band").notNull(),
  staffCount: integer("staff_count"),
  message: text("message"),
  logoUrl: text("logo_url"),
  source: text("source"),
  status: text("status").notNull().default("new"),
  ipAddress: text("ip_address"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const cardAssignmentsHistory = pgTable("card_assignments_history", {
  id: serial("id").primaryKey(),
  cardId: integer("card_id").notNull(),
  previousOwnerId: integer("previous_owner_id"),
  newOwnerId: integer("new_owner_id"),
  actionType: text("action_type").notNull(),
  note: text("note"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const cardsRelations = relations(cards, ({ one, many }) => ({
  owner: one(users, { fields: [cards.ownerId], references: [users.id] }),
  profile: one(profiles, { fields: [cards.profileId], references: [profiles.id] }),
  tapEvents: many(cardTapEvents),
  assignmentHistory: many(cardAssignmentsHistory),
}));

export const cardTapEventsRelations = relations(cardTapEvents, ({ one }) => ({
  card: one(cards, { fields: [cardTapEvents.cardId], references: [cards.id] }),
}));

export const cardAssignmentsHistoryRelations = relations(cardAssignmentsHistory, ({ one }) => ({
  card: one(cards, { fields: [cardAssignmentsHistory.cardId], references: [cards.id] }),
}));

// Profile interaction events (analytics)
export const profileEvents = pgTable("profile_events", {
  id: serial("id").primaryKey(),
  profileId: integer("profile_id").notNull(),
  eventType: text("event_type").notNull(), // view|cta_click|call_click|email_click|whatsapp_click|website_click|social_click|booking_click|save_contact|form_submit|qr_scan
  metadata: jsonb("metadata").$type<Record<string, string>>(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const profileEventsRelations = relations(profileEvents, ({ one }) => ({
  profile: one(profiles, { fields: [profileEvents.profileId], references: [profiles.id] }),
}));

export const insertProfileEventSchema = createInsertSchema(profileEvents).omit({ id: true, createdAt: true });
export type ProfileEvent = typeof profileEvents.$inferSelect;
export type InsertProfileEvent = z.infer<typeof insertProfileEventSchema>;

// Organizations
export const organizations = pgTable("organizations", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  logoUrl: text("logo_url"),
  ownerUserId: integer("owner_user_id").notNull(),
  planType: text("plan_type").notNull().default("free"),
  brandingColor: text("branding_color"),
  defaultTheme: text("default_theme"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const organizationMembers = pgTable("organization_members", {
  id: serial("id").primaryKey(),
  organizationId: integer("organization_id").notNull(),
  userId: integer("user_id").notNull(),
  role: text("role").notNull().default("member"),
  department: text("department"),
  status: text("status").notNull().default("active"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const organizationInvitations = pgTable("organization_invitations", {
  id: serial("id").primaryKey(),
  organizationId: integer("organization_id").notNull(),
  email: text("email").notNull(),
  role: text("role").notNull().default("member"),
  token: text("token").notNull().unique(),
  status: text("status").notNull().default("pending"),
  invitedByUserId: integer("invited_by_user_id").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  expiresAt: timestamp("expires_at").notNull(),
});

export const organizationCards = pgTable("organization_cards", {
  id: serial("id").primaryKey(),
  organizationId: integer("organization_id").notNull(),
  cardId: integer("card_id").notNull(),
  assignedUserId: integer("assigned_user_id"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const organizationsRelations = relations(organizations, ({ one, many }) => ({
  owner: one(users, { fields: [organizations.ownerUserId], references: [users.id] }),
  members: many(organizationMembers),
  invitations: many(organizationInvitations),
  cards: many(organizationCards),
}));

export const organizationMembersRelations = relations(organizationMembers, ({ one }) => ({
  organization: one(organizations, { fields: [organizationMembers.organizationId], references: [organizations.id] }),
  user: one(users, { fields: [organizationMembers.userId], references: [users.id] }),
}));

export const organizationInvitationsRelations = relations(organizationInvitations, ({ one }) => ({
  organization: one(organizations, { fields: [organizationInvitations.organizationId], references: [organizations.id] }),
  invitedBy: one(users, { fields: [organizationInvitations.invitedByUserId], references: [users.id] }),
}));

export const organizationCardsRelations = relations(organizationCards, ({ one }) => ({
  organization: one(organizations, { fields: [organizationCards.organizationId], references: [organizations.id] }),
  card: one(cards, { fields: [organizationCards.cardId], references: [cards.id] }),
  assignedUser: one(users, { fields: [organizationCards.assignedUserId], references: [users.id] }),
}));

// === CHECKOUT / PAYMENTS ===

export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  userId: integer("user_id"),
  paypalOrderId: text("paypal_order_id").notNull().unique(),
  paypalCaptureId: text("paypal_capture_id"),
  status: text("status").notNull().default("draft"),
  amount: text("amount").notNull(),
  currency: text("currency").notNull().default("GBP"),
  sku: text("sku").notNull(),
  productType: text("product_type").notNull(),
  customerEmail: text("customer_email"),
  customerName: text("customer_name"),
  shippingAddress: text("shipping_address"),
  shippedAt: timestamp("shipped_at"),
  disputedAt: timestamp("disputed_at"),
  refundedAt: timestamp("refunded_at"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const checkoutActivationTokens = pgTable("checkout_activation_tokens", {
  id: serial("id").primaryKey(),
  orderId: integer("order_id").notNull(),
  token: text("token").notNull().unique(),
  expiresAt: timestamp("expires_at").notNull(),
  consumedAt: timestamp("consumed_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const webhookEvents = pgTable("webhook_events", {
  id: serial("id").primaryKey(),
  paypalEventId: text("paypal_event_id").notNull(),
  eventType: text("event_type").notNull(),
  payloadJson: jsonb("payload_json"),
  processedAt: timestamp("processed_at").defaultNow(),
  createdAt: timestamp("created_at").defaultNow(),
}, (table) => [
  uniqueIndex("webhook_events_paypal_event_id_unique").on(table.paypalEventId),
]);

export const ordersRelations = relations(orders, ({ one, many }) => ({
  user: one(users, { fields: [orders.userId], references: [users.id] }),
  activationTokens: many(checkoutActivationTokens),
}));

export const checkoutActivationTokensRelations = relations(checkoutActivationTokens, ({ one }) => ({
  order: one(orders, { fields: [checkoutActivationTokens.orderId], references: [orders.id] }),
}));

export type Order = typeof orders.$inferSelect;
export type InsertOrder = typeof orders.$inferInsert;
export type CheckoutActivationToken = typeof checkoutActivationTokens.$inferSelect;
export type InsertCheckoutActivationToken = typeof checkoutActivationTokens.$inferInsert;
export type WebhookEvent = typeof webhookEvents.$inferSelect;
export type InsertWebhookEvent = typeof webhookEvents.$inferInsert;

// Schemas
export const insertUserSchema = createInsertSchema(users).omit({ id: true, createdAt: true, isAdmin: true });
export const insertProfileSchema = createInsertSchema(profiles).omit({ id: true, userId: true, createdAt: true });
export const insertLeadSchema = createInsertSchema(leads).omit({ id: true, profileId: true, createdAt: true });
export const insertTestimonialSchema = createInsertSchema(testimonials).omit({ id: true, userId: true, status: true, createdAt: true });
export const insertSiteSettingSchema = createInsertSchema(siteSettings).omit({ id: true, updatedAt: true });
export const insertCardSchema = createInsertSchema(cards).omit({ id: true, createdAt: true, updatedAt: true, tapCount: true, qrScanCount: true });
export const insertCardTapEventSchema = createInsertSchema(cardTapEvents).omit({ id: true, createdAt: true });
export const insertCardAssignmentSchema = createInsertSchema(cardAssignmentsHistory).omit({ id: true, createdAt: true });
export const insertUnknownCardTapSchema = createInsertSchema(unknownCardTaps).omit({ id: true, firstTapAt: true, lastTapAt: true });
export const insertOrganizationSchema = createInsertSchema(organizations).omit({ id: true, createdAt: true, updatedAt: true });
export const insertOrganizationMemberSchema = createInsertSchema(organizationMembers).omit({ id: true, createdAt: true, updatedAt: true });
export const insertOrganizationInvitationSchema = createInsertSchema(organizationInvitations).omit({ id: true, createdAt: true });
export const insertOrganizationCardSchema = createInsertSchema(organizationCards).omit({ id: true, createdAt: true });

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type Profile = typeof profiles.$inferSelect;
export type InsertProfile = z.infer<typeof insertProfileSchema>;
export type Lead = typeof leads.$inferSelect;
export type InsertLead = z.infer<typeof insertLeadSchema>;

export type Testimonial = typeof testimonials.$inferSelect;
export type InsertTestimonial = z.infer<typeof insertTestimonialSchema>;

export type Card = typeof cards.$inferSelect;
export type InsertCard = z.infer<typeof insertCardSchema>;
export type CardTapEvent = typeof cardTapEvents.$inferSelect;
export type InsertCardTapEvent = z.infer<typeof insertCardTapEventSchema>;
export type CardAssignment = typeof cardAssignmentsHistory.$inferSelect;
export type InsertCardAssignment = z.infer<typeof insertCardAssignmentSchema>;
export type UnknownCardTap = typeof unknownCardTaps.$inferSelect;
export type InsertUnknownCardTap = z.infer<typeof insertUnknownCardTapSchema>;
export type QuoteRequest = typeof quoteRequests.$inferSelect;
export type InsertQuoteRequest = typeof quoteRequests.$inferInsert;

export type Organization = typeof organizations.$inferSelect;
export type InsertOrganization = z.infer<typeof insertOrganizationSchema>;
export type OrganizationMember = typeof organizationMembers.$inferSelect;
export type InsertOrganizationMember = z.infer<typeof insertOrganizationMemberSchema>;
export type OrganizationInvitation = typeof organizationInvitations.$inferSelect;
export type InsertOrganizationInvitation = z.infer<typeof insertOrganizationInvitationSchema>;
export type OrganizationCard = typeof organizationCards.$inferSelect;
export type InsertOrganizationCard = z.infer<typeof insertOrganizationCardSchema>;

export type CreateProfileRequest = InsertProfile;
export type UpdateProfileRequest = Partial<InsertProfile>;
