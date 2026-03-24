-- ============================================================
-- VIPキャスティング Database Schema
-- Run this in Supabase SQL Editor
-- ============================================================

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";  -- For fuzzy text search

-- ============================================================
-- 1. USERS & ORGANIZATIONS
-- ============================================================

-- User profiles (extends Supabase auth.users)
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  display_name TEXT NOT NULL,
  avatar_url TEXT,
  phone TEXT,
  postal_code TEXT,
  address TEXT,
  bio TEXT,
  website TEXT,
  -- Role: 'buyer', 'seller', 'both', 'admin'
  role TEXT NOT NULL DEFAULT 'buyer' CHECK (role IN ('buyer', 'seller', 'both', 'admin')),
  -- Buyer-specific
  company_name TEXT,
  buyer_type TEXT CHECK (buyer_type IN ('advertiser', 'agency')),
  -- Seller-specific
  handle TEXT UNIQUE,
  seller_type TEXT CHECK (seller_type IN ('individual', 'agency')),
  gender TEXT CHECK (gender IN ('male', 'female', 'other', 'undisclosed')),
  age INTEGER,
  location TEXT,
  -- Platform stats (seller)
  platforms JSONB DEFAULT '[]',  -- [{platform, url, followers, engagement}]
  genres TEXT[] DEFAULT '{}',
  -- Trust & status
  kyc_status TEXT DEFAULT 'unverified' CHECK (kyc_status IN ('unverified', 'pending', 'verified', 'rejected')),
  visibility TEXT DEFAULT 'public' CHECK (visibility IN ('public', 'private', 'secret')),
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'suspended', 'banned')),
  admin_score INTEGER DEFAULT 50,
  -- Badges
  good_badge BOOLEAN DEFAULT FALSE,
  vip_badge BOOLEAN DEFAULT FALSE,
  hidden_vip_badge BOOLEAN DEFAULT FALSE,
  verified_badge BOOLEAN DEFAULT FALSE,
  -- Privacy settings (seller)
  privacy_settings JSONB DEFAULT '{}',
  -- Stats
  total_deals INTEGER DEFAULT 0,
  avg_rating NUMERIC(3,2) DEFAULT 0,
  -- Timestamps
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Organizations (for buyer companies and seller agencies)
CREATE TABLE public.organizations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('buyer', 'seller')),
  owner_id UUID NOT NULL REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Organization members
CREATE TABLE public.org_members (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  org_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  role TEXT NOT NULL DEFAULT 'member' CHECK (role IN ('admin', 'member', 'viewer')),
  status TEXT NOT NULL DEFAULT 'invited' CHECK (status IN ('invited', 'active', 'removed')),
  invited_email TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(org_id, user_id)
);

-- ============================================================
-- 2. PRODUCTS (Advertising slots)
-- ============================================================

CREATE TABLE public.products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  seller_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  platform TEXT NOT NULL,  -- 'instagram', 'tiktok', 'youtube', 'x'
  type TEXT NOT NULL,      -- 'feed', 'reel', 'story', 'video', 'post'
  price INTEGER NOT NULL,  -- JPY
  description TEXT,
  delivery_days INTEGER DEFAULT 7,
  published BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 3. PROJECTS (Campaigns/Jobs)
-- ============================================================

CREATE TABLE public.projects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  buyer_id UUID NOT NULL REFERENCES public.profiles(id),
  org_id UUID REFERENCES public.organizations(id),
  title TEXT NOT NULL,
  description TEXT,
  -- Type: 'recruit' (募集型), 'scout' (指名型), 'purchase' (購入型)
  type TEXT NOT NULL DEFAULT 'recruit' CHECK (type IN ('recruit', 'scout', 'purchase')),
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN (
    'draft', 'open', 'selecting', 'in_progress', 'delivering',
    'reviewing', 'completed', 'cancelled'
  )),
  -- Requirements
  platforms TEXT[] DEFAULT '{}',
  format TEXT,  -- 'feed', 'reel', 'story', etc.
  genres TEXT[] DEFAULT '{}',
  -- Budget & schedule
  reward_type TEXT DEFAULT 'fixed' CHECK (reward_type IN ('fixed', 'negotiable', 'performance')),
  budget_min INTEGER,
  budget_max INTEGER,
  slots INTEGER DEFAULT 1,  -- Number of influencers needed
  application_deadline TIMESTAMPTZ,
  post_deadline TIMESTAMPTZ,
  -- Content guidelines
  pr_notes TEXT,
  ng_notes TEXT,
  hashtags TEXT[] DEFAULT '{}',
  -- Visibility
  vip_only BOOLEAN DEFAULT FALSE,
  -- Stats
  applicant_count INTEGER DEFAULT 0,
  view_count INTEGER DEFAULT 0,
  -- Timestamps
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 4. APPLICATIONS (Project applicants)
-- ============================================================

CREATE TABLE public.applications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  seller_id UUID NOT NULL REFERENCES public.profiles(id),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'selected', 'rejected', 'withdrawn')),
  note TEXT,
  proposed_price INTEGER,
  applied_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(project_id, seller_id)
);

-- ============================================================
-- 5. DEALS (Transactions)
-- ============================================================

CREATE TABLE public.deals (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  -- References
  project_id UUID REFERENCES public.projects(id),
  product_id UUID REFERENCES public.products(id),
  application_id UUID REFERENCES public.applications(id),
  buyer_id UUID NOT NULL REFERENCES public.profiles(id),
  seller_id UUID NOT NULL REFERENCES public.profiles(id),
  -- Type inherits from project or direct purchase
  type TEXT NOT NULL CHECK (type IN ('recruit', 'scout', 'purchase')),
  -- Status workflow
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN (
    'pending',       -- 承認待ち
    'accepted',      -- 承認済み
    'in_progress',   -- 進行中
    'delivered',     -- 納品済み
    'revision',      -- 差戻し
    'reviewing',     -- 検収中
    'completed',     -- 完了
    'cancelled',     -- キャンセル
    'disputed'       -- 調停中
  )),
  -- Financial
  amount INTEGER NOT NULL,
  platform_fee INTEGER DEFAULT 0,
  escrow_status TEXT DEFAULT 'none' CHECK (escrow_status IN ('none', 'held', 'released', 'refunded')),
  -- Delivery
  platform TEXT,
  deadline TIMESTAMPTZ,
  revision_count INTEGER DEFAULT 0,
  max_revisions INTEGER DEFAULT 3,
  -- Mediation
  mediation_status TEXT CHECK (mediation_status IN ('none', 'requested', 'in_progress', 'resolved')),
  mediation_notes TEXT,
  -- Timestamps
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 6. DELIVERABLES
-- ============================================================

CREATE TABLE public.deliverables (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  deal_id UUID NOT NULL REFERENCES public.deals(id) ON DELETE CASCADE,
  -- Submission
  url TEXT,
  screenshot_url TEXT,
  notes TEXT,
  -- Status
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'submitted', 'approved', 'rejected')),
  rejection_reason TEXT,
  -- Version tracking
  version INTEGER DEFAULT 1,
  submitted_at TIMESTAMPTZ,
  reviewed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 7. REPORTS (Post-delivery analytics)
-- ============================================================

CREATE TABLE public.reports (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  deal_id UUID NOT NULL REFERENCES public.deals(id) ON DELETE CASCADE,
  seller_id UUID NOT NULL REFERENCES public.profiles(id),
  -- Metrics (platform-specific)
  metrics JSONB DEFAULT '{}',  -- {impressions, reach, likes, comments, shares, saves, clicks, ...}
  attachments TEXT[] DEFAULT '{}',  -- Screenshot URLs
  notes TEXT,
  submitted_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 8. CHAT / MESSAGING
-- ============================================================

CREATE TABLE public.chat_rooms (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  deal_id UUID REFERENCES public.deals(id) ON DELETE CASCADE,
  -- For DM without deal context
  buyer_id UUID NOT NULL REFERENCES public.profiles(id),
  seller_id UUID NOT NULL REFERENCES public.profiles(id),
  type TEXT DEFAULT 'deal' CHECK (type IN ('deal', 'scout', 'dm')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(deal_id)
);

CREATE TABLE public.chat_messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  room_id UUID NOT NULL REFERENCES public.chat_rooms(id) ON DELETE CASCADE,
  sender_id UUID NOT NULL REFERENCES public.profiles(id),
  content TEXT NOT NULL,
  -- Anti-jump: masked external links
  content_masked TEXT,
  links_detected BOOLEAN DEFAULT FALSE,
  -- Read status
  read_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 9. REVIEWS
-- ============================================================

CREATE TABLE public.reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  deal_id UUID NOT NULL REFERENCES public.deals(id),
  reviewer_id UUID NOT NULL REFERENCES public.profiles(id),
  reviewee_id UUID NOT NULL REFERENCES public.profiles(id),
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  -- Appeal
  appeal_status TEXT DEFAULT 'none' CHECK (appeal_status IN ('none', 'appealed', 'reviewed', 'removed')),
  appeal_reason TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(deal_id, reviewer_id)
);

-- ============================================================
-- 10. NOTIFICATIONS
-- ============================================================

CREATE TABLE public.notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  type TEXT NOT NULL,  -- 'deal_status', 'new_message', 'application', 'scout', 'review', 'system'
  title TEXT NOT NULL,
  body TEXT,
  link TEXT,  -- Internal navigation path
  read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 11. SCHEDULE / EVENTS
-- ============================================================

CREATE TABLE public.events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  date DATE NOT NULL,
  type TEXT DEFAULT 'custom' CHECK (type IN ('custom', 'project', 'meeting', 'deadline')),
  note TEXT,
  deal_id UUID REFERENCES public.deals(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 12. PAYOUTS
-- ============================================================

CREATE TABLE public.payouts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  seller_id UUID NOT NULL REFERENCES public.profiles(id),
  amount INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'completed', 'failed')),
  bank_account_last4 TEXT,
  stripe_transfer_id TEXT,
  requested_at TIMESTAMPTZ DEFAULT NOW(),
  completed_at TIMESTAMPTZ
);

-- ============================================================
-- 13. BADGE REQUESTS
-- ============================================================

CREATE TABLE public.badge_requests (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.profiles(id),
  badge_type TEXT NOT NULL CHECK (badge_type IN ('verified', 'good', 'vip', 'hidden_vip')),
  platform TEXT,
  followers INTEGER,
  engagement_rate NUMERIC(5,2),
  evidence_url TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  rejection_reason TEXT,
  reviewed_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  reviewed_at TIMESTAMPTZ
);

-- ============================================================
-- 14. AUDIT LOG
-- ============================================================

CREATE TABLE public.audit_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  actor_id UUID REFERENCES public.profiles(id),
  actor_role TEXT,
  operation_type TEXT NOT NULL,
  target_type TEXT,  -- 'user', 'deal', 'badge', 'ranking', etc.
  target_id UUID,
  detail JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 15. RANKING (Admin-managed priority scores)
-- ============================================================

CREATE TABLE public.ranking_scores (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) UNIQUE,
  base_score INTEGER DEFAULT 50,      -- AI/system calculated
  manual_score INTEGER DEFAULT 0,     -- Admin override (-100 to 100)
  updated_by UUID REFERENCES public.profiles(id),
  reason TEXT,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 16. REFERRAL SYSTEM (Phase 2)
-- ============================================================

CREATE TABLE public.referrals (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  referrer_id UUID NOT NULL REFERENCES public.profiles(id),
  referred_id UUID NOT NULL REFERENCES public.profiles(id),
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'inactive')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(referred_id)  -- Each user can have only one referrer
);

CREATE TABLE public.referral_ledger (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  deal_id UUID NOT NULL REFERENCES public.deals(id),
  referrer_id UUID NOT NULL REFERENCES public.profiles(id),
  referred_id UUID NOT NULL REFERENCES public.profiles(id),
  platform_fee INTEGER NOT NULL,
  reward_amount INTEGER NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'applied', 'reversed')),
  note TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- NOTIFICATION PREFERENCES
-- ============================================================

CREATE TABLE public.notification_preferences (
  user_id UUID PRIMARY KEY REFERENCES public.profiles(id) ON DELETE CASCADE,
  deal_message BOOLEAN DEFAULT TRUE,
  deal_status BOOLEAN DEFAULT TRUE,
  application_new BOOLEAN DEFAULT TRUE,
  application_selected BOOLEAN DEFAULT TRUE,
  review_new BOOLEAN DEFAULT TRUE,
  system_notice BOOLEAN DEFAULT TRUE,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- INDEXES
-- ============================================================

-- Profiles
CREATE INDEX idx_profiles_role ON public.profiles(role);
CREATE INDEX idx_profiles_handle ON public.profiles(handle);
CREATE INDEX idx_profiles_status ON public.profiles(status);
CREATE INDEX idx_profiles_genres ON public.profiles USING GIN(genres);
CREATE INDEX idx_profiles_display_name_trgm ON public.profiles USING GIN(display_name gin_trgm_ops);

-- Products
CREATE INDEX idx_products_seller ON public.products(seller_id);
CREATE INDEX idx_products_platform ON public.products(platform);

-- Projects
CREATE INDEX idx_projects_buyer ON public.projects(buyer_id);
CREATE INDEX idx_projects_status ON public.projects(status);
CREATE INDEX idx_projects_type ON public.projects(type);

-- Applications
CREATE INDEX idx_applications_project ON public.applications(project_id);
CREATE INDEX idx_applications_seller ON public.applications(seller_id);

-- Deals
CREATE INDEX idx_deals_buyer ON public.deals(buyer_id);
CREATE INDEX idx_deals_seller ON public.deals(seller_id);
CREATE INDEX idx_deals_status ON public.deals(status);
CREATE INDEX idx_deals_project ON public.deals(project_id);

-- Chat
CREATE INDEX idx_chat_messages_room ON public.chat_messages(room_id);
CREATE INDEX idx_chat_messages_created ON public.chat_messages(created_at);

-- Notifications
CREATE INDEX idx_notifications_user ON public.notifications(user_id);
CREATE INDEX idx_notifications_read ON public.notifications(user_id, read);

-- Audit
CREATE INDEX idx_audit_logs_actor ON public.audit_logs(actor_id);
CREATE INDEX idx_audit_logs_type ON public.audit_logs(operation_type);
CREATE INDEX idx_audit_logs_created ON public.audit_logs(created_at);

-- ============================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.org_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.deals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.deliverables ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_rooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payouts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.badge_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ranking_scores ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.referrals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.referral_ledger ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notification_preferences ENABLE ROW LEVEL SECURITY;

-- ============================================================
-- RLS POLICIES
-- ============================================================

-- Profiles: anyone can read public profiles, users can update own
CREATE POLICY "Public profiles are viewable by everyone"
  ON public.profiles FOR SELECT
  USING (visibility = 'public' OR id = auth.uid());

CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  USING (id = auth.uid());

CREATE POLICY "Users can insert own profile"
  ON public.profiles FOR INSERT
  WITH CHECK (id = auth.uid());

-- Products: public read, seller can manage own
CREATE POLICY "Published products are viewable"
  ON public.products FOR SELECT
  USING (published = TRUE OR seller_id = auth.uid());

CREATE POLICY "Sellers manage own products"
  ON public.products FOR ALL
  USING (seller_id = auth.uid());

-- Projects: public read for open projects, buyer manages own
CREATE POLICY "Open projects are viewable"
  ON public.projects FOR SELECT
  USING (status IN ('open', 'selecting') OR buyer_id = auth.uid());

CREATE POLICY "Buyers manage own projects"
  ON public.projects FOR ALL
  USING (buyer_id = auth.uid());

-- Applications: project owner and applicant can see
CREATE POLICY "Application visibility"
  ON public.applications FOR SELECT
  USING (
    seller_id = auth.uid()
    OR EXISTS (SELECT 1 FROM public.projects WHERE id = project_id AND buyer_id = auth.uid())
  );

CREATE POLICY "Sellers can apply"
  ON public.applications FOR INSERT
  WITH CHECK (seller_id = auth.uid());

CREATE POLICY "Applicants can update own"
  ON public.applications FOR UPDATE
  USING (seller_id = auth.uid());

-- Deals: buyer and seller can see their own deals
CREATE POLICY "Deal participants can view"
  ON public.deals FOR SELECT
  USING (buyer_id = auth.uid() OR seller_id = auth.uid());

CREATE POLICY "Deal participants can update"
  ON public.deals FOR UPDATE
  USING (buyer_id = auth.uid() OR seller_id = auth.uid());

-- Deliverables: deal participants only
CREATE POLICY "Deliverable access"
  ON public.deliverables FOR ALL
  USING (EXISTS (
    SELECT 1 FROM public.deals
    WHERE id = deal_id AND (buyer_id = auth.uid() OR seller_id = auth.uid())
  ));

-- Reports: deal participants only
CREATE POLICY "Report access"
  ON public.reports FOR ALL
  USING (EXISTS (
    SELECT 1 FROM public.deals
    WHERE id = deal_id AND (buyer_id = auth.uid() OR seller_id = auth.uid())
  ));

-- Chat rooms: participants only
CREATE POLICY "Chat room access"
  ON public.chat_rooms FOR SELECT
  USING (buyer_id = auth.uid() OR seller_id = auth.uid());

-- Chat messages: room participants only
CREATE POLICY "Chat message access"
  ON public.chat_messages FOR SELECT
  USING (EXISTS (
    SELECT 1 FROM public.chat_rooms
    WHERE id = room_id AND (buyer_id = auth.uid() OR seller_id = auth.uid())
  ));

CREATE POLICY "Chat message send"
  ON public.chat_messages FOR INSERT
  WITH CHECK (sender_id = auth.uid() AND EXISTS (
    SELECT 1 FROM public.chat_rooms
    WHERE id = room_id AND (buyer_id = auth.uid() OR seller_id = auth.uid())
  ));

-- Reviews: public read, reviewer can write
CREATE POLICY "Reviews are public"
  ON public.reviews FOR SELECT
  USING (TRUE);

CREATE POLICY "Reviewers can write"
  ON public.reviews FOR INSERT
  WITH CHECK (reviewer_id = auth.uid());

-- Notifications: own only
CREATE POLICY "Own notifications"
  ON public.notifications FOR ALL
  USING (user_id = auth.uid());

-- Events: own only
CREATE POLICY "Own events"
  ON public.events FOR ALL
  USING (user_id = auth.uid());

-- Payouts: own only
CREATE POLICY "Own payouts"
  ON public.payouts FOR SELECT
  USING (seller_id = auth.uid());

-- Badge requests: own or admin
CREATE POLICY "Badge request visibility"
  ON public.badge_requests FOR SELECT
  USING (user_id = auth.uid());

CREATE POLICY "Users can submit badge requests"
  ON public.badge_requests FOR INSERT
  WITH CHECK (user_id = auth.uid());

-- Notification preferences: own only
CREATE POLICY "Own notification prefs"
  ON public.notification_preferences FOR ALL
  USING (user_id = auth.uid());

-- Audit logs: admin only (via service role, not anon key)
-- No RLS policy for anon - admins use service role

-- Ranking scores: public read
CREATE POLICY "Ranking scores are public"
  ON public.ranking_scores FOR SELECT
  USING (TRUE);

-- Organizations: members can see
CREATE POLICY "Org members can view"
  ON public.organizations FOR SELECT
  USING (
    owner_id = auth.uid()
    OR EXISTS (SELECT 1 FROM public.org_members WHERE org_id = id AND user_id = auth.uid())
  );

CREATE POLICY "Owners manage orgs"
  ON public.organizations FOR ALL
  USING (owner_id = auth.uid());

-- Org members
CREATE POLICY "Org member visibility"
  ON public.org_members FOR SELECT
  USING (
    user_id = auth.uid()
    OR EXISTS (SELECT 1 FROM public.organizations WHERE id = org_id AND owner_id = auth.uid())
  );

-- ============================================================
-- FUNCTIONS & TRIGGERS
-- ============================================================

-- Auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, display_name, role)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'display_name', split_part(NEW.email, '@', 1)),
    COALESCE(NEW.raw_user_meta_data->>'role', 'buyer')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Auto-update updated_at
CREATE OR REPLACE FUNCTION public.update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER profiles_updated_at BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

CREATE TRIGGER products_updated_at BEFORE UPDATE ON public.products
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

CREATE TRIGGER projects_updated_at BEFORE UPDATE ON public.projects
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

CREATE TRIGGER applications_updated_at BEFORE UPDATE ON public.applications
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

CREATE TRIGGER deals_updated_at BEFORE UPDATE ON public.deals
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

-- Update profile stats when reviews are added
CREATE OR REPLACE FUNCTION public.update_review_stats()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE public.profiles
  SET
    avg_rating = (
      SELECT COALESCE(AVG(rating), 0)
      FROM public.reviews
      WHERE reviewee_id = NEW.reviewee_id AND appeal_status != 'removed'
    ),
    total_deals = (
      SELECT COUNT(DISTINCT deal_id)
      FROM public.reviews
      WHERE reviewee_id = NEW.reviewee_id
    )
  WHERE id = NEW.reviewee_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_review_created
  AFTER INSERT ON public.reviews
  FOR EACH ROW EXECUTE FUNCTION public.update_review_stats();

-- Update project applicant count
CREATE OR REPLACE FUNCTION public.update_applicant_count()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE public.projects
  SET applicant_count = (
    SELECT COUNT(*) FROM public.applications
    WHERE project_id = COALESCE(NEW.project_id, OLD.project_id)
    AND status != 'withdrawn'
  )
  WHERE id = COALESCE(NEW.project_id, OLD.project_id);
  RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_application_change
  AFTER INSERT OR UPDATE OR DELETE ON public.applications
  FOR EACH ROW EXECUTE FUNCTION public.update_applicant_count();

-- ============================================================
-- SEED DATA (Optional - for development)
-- ============================================================

-- Admin user profile will be created via auth signup + manual role update:
-- UPDATE public.profiles SET role = 'admin' WHERE email = 'admin@vipcasting.jp';
