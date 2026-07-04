CREATE TABLE menu_items (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  name TEXT NOT NULL,
  name_ar TEXT DEFAULT '',
  category TEXT NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  description TEXT DEFAULT '',
  image TEXT DEFAULT '',
  available BOOLEAN DEFAULT true,
  featured BOOLEAN DEFAULT false,
  last_updated DATE DEFAULT CURRENT_DATE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE orders (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  order_id TEXT UNIQUE NOT NULL,
  customer TEXT NOT NULL,
  items JSONB DEFAULT '[]',
  total DECIMAL(10,2) NOT NULL,
  status TEXT DEFAULT 'pending',
  payment TEXT DEFAULT 'unpaid',
  date TIMESTAMPTZ DEFAULT NOW(),
  phone TEXT DEFAULT '',
  note TEXT DEFAULT ''
);

CREATE TABLE customers (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  name TEXT NOT NULL,
  phone TEXT DEFAULT '',
  email TEXT DEFAULT '',
  orders_count INT DEFAULT 0,
  spent DECIMAL(10,2) DEFAULT 0,
  last_order DATE,
  favorite TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE reviews (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  customer TEXT NOT NULL,
  rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
  date DATE DEFAULT CURRENT_DATE,
  review TEXT DEFAULT '',
  replied BOOLEAN DEFAULT false,
  reply TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE reservations (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  customer TEXT NOT NULL,
  phone TEXT DEFAULT '',
  email TEXT DEFAULT '',
  guests INT DEFAULT 1,
  date DATE NOT NULL,
  time TEXT NOT NULL,
  occasion TEXT DEFAULT '',
  status TEXT DEFAULT 'pending',
  note TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE messages (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  name TEXT NOT NULL,
  phone TEXT DEFAULT '',
  message TEXT NOT NULL,
  date TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE gallery_images (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  src TEXT NOT NULL,
  alt TEXT DEFAULT '',
  span TEXT DEFAULT 'row-span-1',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE site_content (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  key TEXT UNIQUE NOT NULL,
  value JSONB NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE notifications (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  type TEXT NOT NULL,
  message TEXT NOT NULL,
  date TIMESTAMPTZ DEFAULT NOW(),
  read BOOLEAN DEFAULT false
);

INSERT INTO site_content (key, value) VALUES
  ('hero', '{"title": "", "subtitle": "", "image": ""}'),
  ('about', '{"title": "", "paragraphs": [], "image": ""}')
ON CONFLICT (key) DO NOTHING;

ALTER TABLE menu_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE reservations ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "allow_all" ON menu_items FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "allow_all" ON orders FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "allow_all" ON customers FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "allow_all" ON reviews FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "allow_all" ON reservations FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "allow_all" ON messages FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "allow_all" ON gallery_images FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "allow_all" ON site_content FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "allow_all" ON notifications FOR ALL USING (true) WITH CHECK (true);
