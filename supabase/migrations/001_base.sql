-- ============================
-- COMICVERSE - BASE SCHEMA
-- ============================

-- ENUMS
CREATE TYPE reading_status AS ENUM (
  'reading', 'completed', 'planned', 'paused', 'dropped'
);

CREATE TYPE notification_type AS ENUM (
  'follow', 'review_like', 'collection_add', 'achievement',
  'reply', 'club_invite', 'system'
);

CREATE TYPE collection_visibility AS ENUM (
  'public', 'private', 'followers_only'
);

-- EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE EXTENSION IF NOT EXISTS "pgvector";

-- ============================
-- PROFILES
-- ============================
CREATE TABLE profiles (
  id               UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username         TEXT UNIQUE NOT NULL,
  display_name     TEXT,
  avatar_url       TEXT,
  bio              TEXT DEFAULT '',
  website          TEXT,
  reading_hours    INT DEFAULT 0,
  series_completed INT DEFAULT 0,
  created_at       TIMESTAMPTZ DEFAULT NOW(),
  updated_at       TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_profiles_username ON profiles(username);

-- ============================
-- READING LISTS
-- ============================
CREATE TABLE reading_lists (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id       UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  series_id     TEXT NOT NULL,
  status        reading_status NOT NULL DEFAULT 'planned',
  chapters_read INT DEFAULT 0,
  score         INT CHECK (score >= 1 AND score <= 10),
  started_at    TIMESTAMPTZ,
  completed_at  TIMESTAMPTZ,
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  updated_at    TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, series_id)
);

CREATE INDEX idx_reading_lists_user ON reading_lists(user_id);
CREATE INDEX idx_reading_lists_status ON reading_lists(user_id, status);
CREATE INDEX idx_reading_lists_series ON reading_lists(series_id);

-- ============================
-- FAVORITES
-- ============================
CREATE TABLE favorites (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id    UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  series_id  TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, series_id)
);

CREATE INDEX idx_favorites_user ON favorites(user_id);
CREATE INDEX idx_favorites_series ON favorites(series_id);

-- ============================
-- RATINGS
-- ============================
CREATE TABLE ratings (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id    UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  series_id  TEXT NOT NULL,
  rating     INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, series_id)
);

CREATE INDEX idx_ratings_series ON ratings(series_id);

-- ============================
-- REVIEWS
-- ============================
CREATE TABLE reviews (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  series_id   TEXT NOT NULL,
  content     TEXT NOT NULL,
  likes_count INT DEFAULT 0,
  is_spoiler  BOOLEAN DEFAULT FALSE,
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  updated_at  TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, series_id)
);

CREATE INDEX idx_reviews_series ON reviews(series_id);
CREATE INDEX idx_reviews_user ON reviews(user_id);

-- ============================
-- REVIEW LIKES
-- ============================
CREATE TABLE review_likes (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id    UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  review_id  UUID NOT NULL REFERENCES reviews(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, review_id)
);

-- ============================
-- COLLECTIONS
-- ============================
CREATE TABLE collections (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id      UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  title        TEXT NOT NULL,
  description  TEXT DEFAULT '',
  visibility   collection_visibility DEFAULT 'public',
  cover_series TEXT,
  created_at   TIMESTAMPTZ DEFAULT NOW(),
  updated_at   TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_collections_user ON collections(user_id);

CREATE TABLE collection_items (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  collection_id  UUID NOT NULL REFERENCES collections(id) ON DELETE CASCADE,
  series_id      TEXT NOT NULL,
  "order"        INT DEFAULT 0,
  notes          TEXT,
  created_at     TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(collection_id, series_id)
);

CREATE INDEX idx_collection_items_collection ON collection_items(collection_id);

-- ============================
-- FOLLOWERS
-- ============================
CREATE TABLE followers (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  follower_id  UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  following_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  created_at   TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(follower_id, following_id)
);

CREATE INDEX idx_followers_follower ON followers(follower_id);
CREATE INDEX idx_followers_following ON followers(following_id);

-- ============================
-- NOTIFICATIONS
-- ============================
CREATE TABLE notifications (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id    UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  type       notification_type NOT NULL,
  title      TEXT NOT NULL,
  message    TEXT,
  data       JSONB DEFAULT '{}',
  read       BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_notifications_user ON notifications(user_id, read);

-- ============================
-- ACHIEVEMENTS
-- ============================
CREATE TABLE achievements (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug        TEXT UNIQUE NOT NULL,
  title       TEXT NOT NULL,
  description TEXT,
  icon_url    TEXT,
  category    TEXT,
  criteria    JSONB DEFAULT '{}',
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE user_achievements (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  achievement_id  UUID NOT NULL REFERENCES achievements(id) ON DELETE CASCADE,
  unlocked_at     TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, achievement_id)
);

CREATE INDEX idx_user_achievements_user ON user_achievements(user_id);

-- ============================
-- EXPLORER GRAPH EDGES
-- ============================
CREATE TABLE graph_edges (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  source_type   TEXT NOT NULL,
  source_id     TEXT NOT NULL,
  target_type   TEXT NOT NULL,
  target_id     TEXT NOT NULL,
  relation_type TEXT NOT NULL,
  weight        FLOAT DEFAULT 1.0,
  metadata      JSONB DEFAULT '{}',
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(source_type, source_id, target_type, target_id, relation_type)
);

CREATE INDEX idx_graph_edges_source ON graph_edges(source_type, source_id);
CREATE INDEX idx_graph_edges_target ON graph_edges(target_type, target_id);
CREATE INDEX idx_graph_edges_relation ON graph_edges(relation_type);

-- ============================
-- ROW LEVEL SECURITY
-- ============================
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE reading_lists ENABLE ROW LEVEL SECURITY;
ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE ratings ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE review_likes ENABLE ROW LEVEL SECURITY;
ALTER TABLE collections ENABLE ROW LEVEL SECURITY;
ALTER TABLE collection_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE followers ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_achievements ENABLE ROW LEVEL SECURITY;

-- PROFILES
CREATE POLICY "Profiles are viewable by everyone"
  ON profiles FOR SELECT USING (true);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE USING (auth.uid() = id);

-- READING LISTS
CREATE POLICY "Users can view own reading list"
  ON reading_lists FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own reading list"
  ON reading_lists FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own reading list"
  ON reading_lists FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own reading list"
  ON reading_lists FOR DELETE USING (auth.uid() = user_id);

-- FAVORITES
CREATE POLICY "Users can view own favorites"
  ON favorites FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own favorites"
  ON favorites FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own favorites"
  ON favorites FOR DELETE USING (auth.uid() = user_id);

-- RATINGS
CREATE POLICY "Ratings are viewable by everyone"
  ON ratings FOR SELECT USING (true);

CREATE POLICY "Users can manage own ratings"
  ON ratings FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own ratings"
  ON ratings FOR UPDATE USING (auth.uid() = user_id);

-- REVIEWS
CREATE POLICY "Reviews are viewable by everyone"
  ON reviews FOR SELECT USING (true);

CREATE POLICY "Users can insert own reviews"
  ON reviews FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own reviews"
  ON reviews FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own reviews"
  ON reviews FOR DELETE USING (auth.uid() = user_id);

-- REVIEW LIKES
CREATE POLICY "Users can manage own review likes"
  ON review_likes FOR ALL USING (auth.uid() = user_id);

-- COLLECTIONS
CREATE POLICY "Public collections viewable by all"
  ON collections FOR SELECT USING (visibility = 'public' OR auth.uid() = user_id);

CREATE POLICY "Users can insert own collections"
  ON collections FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own collections"
  ON collections FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own collections"
  ON collections FOR DELETE USING (auth.uid() = user_id);

-- COLLECTION ITEMS
CREATE POLICY "Collection items follow collection visibility"
  ON collection_items FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM collections c
      WHERE c.id = collection_id
      AND (c.visibility = 'public' OR c.user_id = auth.uid())
    )
  );

CREATE POLICY "Users can manage own collection items"
  ON collection_items FOR ALL USING (
    EXISTS (
      SELECT 1 FROM collections c
      WHERE c.id = collection_id AND c.user_id = auth.uid()
    )
  );

-- FOLLOWERS
CREATE POLICY "Followers viewable by everyone"
  ON followers FOR SELECT USING (true);

CREATE POLICY "Users can follow others"
  ON followers FOR INSERT WITH CHECK (auth.uid() = follower_id);

CREATE POLICY "Users can unfollow"
  ON followers FOR DELETE USING (auth.uid() = follower_id);

-- NOTIFICATIONS
CREATE POLICY "Users can view own notifications"
  ON notifications FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can update own notifications"
  ON notifications FOR UPDATE USING (auth.uid() = user_id);

-- ACHIEVEMENTS
CREATE POLICY "User achievements viewable by all"
  ON user_achievements FOR SELECT USING (true);

CREATE POLICY "System can insert achievements"
  ON user_achievements FOR INSERT WITH CHECK (auth.uid() = user_id);

-- ============================
-- FUNCTIONS & TRIGGERS
-- ============================
-- Auto-create profile on signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, username, avatar_url)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'preferred_username', 'user_' || substr(NEW.id::text, 1, 8)),
    NEW.raw_user_meta_data->>'avatar_url'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- Update profile stats on reading list change
CREATE OR REPLACE FUNCTION update_profile_stats()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE profiles SET
    series_completed = (SELECT COUNT(*) FROM reading_lists WHERE user_id = COALESCE(NEW.user_id, OLD.user_id) AND status = 'completed'),
    reading_hours = (
      SELECT COALESCE(SUM(chapters_read) * 15 / 60, 0)
      FROM reading_lists
      WHERE user_id = COALESCE(NEW.user_id, OLD.user_id)
    )
  WHERE id = COALESCE(NEW.user_id, OLD.user_id);
  RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_reading_list_change
  AFTER INSERT OR UPDATE OR DELETE ON reading_lists
  FOR EACH ROW EXECUTE FUNCTION update_profile_stats();

-- Update review likes count
CREATE OR REPLACE FUNCTION update_review_likes()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE reviews SET likes_count = likes_count + 1 WHERE id = NEW.review_id;
  ELSE
    UPDATE reviews SET likes_count = likes_count - 1 WHERE id = OLD.review_id;
  END IF;
  RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_review_like_change
  AFTER INSERT OR DELETE ON review_likes
  FOR EACH ROW EXECUTE FUNCTION update_review_likes();

-- ============================
-- SEED ACHIEVEMENTS
-- ============================
INSERT INTO achievements (slug, title, description, category, criteria) VALUES
  ('first_series', 'First Steps', 'Add your first series to your reading list', 'onboarding', '{"type": "reading_list_count", "count": 1}'),
  ('five_series', 'Getting Started', 'Add 5 series to your reading list', 'milestone', '{"type": "reading_list_count", "count": 5}'),
  ('ten_series', 'Dedicated Reader', 'Add 10 series to your reading list', 'milestone', '{"type": "reading_list_count", "count": 10}'),
  ('first_completed', 'Completionist', 'Complete your first series', 'milestone', '{"type": "completed_count", "count": 1}'),
  ('five_completed', 'Bookworm', 'Complete 5 series', 'milestone', '{"type": "completed_count", "count": 5}'),
  ('first_review', 'Critic', 'Write your first review', 'engagement', '{"type": "review_count", "count": 1}'),
  ('five_reviews', 'Voice of Reason', 'Write 5 reviews', 'engagement', '{"type": "review_count", "count": 5}'),
  ('first_collection', 'Curator', 'Create your first collection', 'engagement', '{"type": "collection_count", "count": 1}'),
  ('murim_master', 'Murim Master', 'Read 10 Murim series', 'genre', '{"type": "genre_count", "genre": "Murim", "count": 10}'),
  ('romance_veteran', 'Romance Veteran', 'Read 10 Romance series', 'genre', '{"type": "genre_count", "genre": "Romance", "count": 10}'),
  ('isekai_explorer', 'Isekai Explorer', 'Read 10 Isekai series', 'genre', '{"type": "genre_count", "genre": "Isekai", "count": 10}'),
  ('power_scaler', 'Power Scaling Expert', 'Explore 5 power systems', 'explorer', '{"type": "power_system_count", "count": 5}'),
  ('review_likes_10', 'Influencer', 'Get 10 likes on your reviews', 'social', '{"type": "review_likes", "count": 10}'),
  ('collector_50', 'Collector', 'Add 50 series to your collections', 'milestone', '{"type": "collection_items", "count": 50}');
