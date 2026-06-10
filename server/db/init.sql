CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('admin', 'user', 'student', 'teacher')),
  password_salt TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS messages (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  subject TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'inquiry',
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'unread',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS reviews (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  role TEXT NOT NULL,
  rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment TEXT NOT NULL,
  approved BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS gallery_items (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  image_url TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS events (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  news TEXT NOT NULL,
  description TEXT NOT NULL,
  event_date DATE,
  event_time TIME,
  image_url TEXT,
  location TEXT,
  map_iframe TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO users (name, email, role, password_salt, password_hash)
VALUES
  ('Administrador DRHGA', 'admin@drhga.edu.sv', 'admin', '90c436599b118c9ef52a836852684341', 'c220d2f2d17c3ca4a83ba08375254d0a520f5a607ff98529a321c1143270aaec3c77c141ec895f354ee2d1bdc1bec02d0c278e5f0341c560d00ca64f375c9046'),
  ('Usuario Demo', 'user@drhga.edu.sv', 'user', '3f340bda0054dbf668b5e08bec63a75c', '045833106931bb121a349651bf43c49bedf2300eb72296310d69548a453eacac5aa2ce1866c1202cd797813b224d6a50de1456b30c24b15a078655ea63511a90'),
  ('Estudiante Demo', 'estudiante@drhga.edu.sv', 'student', '22833ab7538c913ff15640e5346caec2', '2f3ef945c4ecbc3d7e0975d0bdeab0ddc90b5cc219be51afd40d8602c2db6e73dcd1e7210ce6186e6cd42282a9d6a4f04d47fd35249e41942872d04369f2af52'),
  ('Docente Demo', 'docente@drhga.edu.sv', 'teacher', '62713d96c4d93c27f7272c47fc508913', '477c5619244f9d91729b7aef7d440a09400b2c3d163c0dd89dccf26cb584ae3f2366fc08e305984ee7be304e5b8fe1afc2286bafa7057e2533b847e76e8a31a5')
ON CONFLICT (email) DO NOTHING;

INSERT INTO reviews (name, email, role, rating, comment)
SELECT 'Maria Garcia', 'maria@example.com', 'Madre de familia', 5, 'Excelente institucion. Mi hijo ha mejorado academica y socialmente.'
WHERE NOT EXISTS (SELECT 1 FROM reviews);

INSERT INTO messages (name, email, phone, subject, category, message)
SELECT 'Familia Ramirez', 'familia@example.com', '23304037', 'Consulta de admisiones', 'admissions', 'Deseamos informacion sobre requisitos de matricula.'
WHERE NOT EXISTS (SELECT 1 FROM messages);

INSERT INTO gallery_items (title, description, image_url, sort_order)
SELECT * FROM (VALUES
  ('Alumnos de escuela', 'Participacion estudiantil en actividades escolares.', '/img/alumnos.jpeg', 1),
  ('Dia del arbol', 'Jornada educativa de conciencia ambiental.', '/img/arbol.jpeg', 2),
  ('Cancha deportiva', 'Espacio para actividades deportivas.', '/img/cancha.jpeg', 3),
  ('Kinder', 'Ambiente inicial para los mas pequenos.', '/img/kinder.jpeg', 4),
  ('Acto civico', 'Participacion civica de estudiantes.', '/img/actocivico.jpeg', 5),
  ('Formacion', 'Momentos de organizacion escolar.', '/img/form.jpeg', 6)
) AS seed(title, description, image_url, sort_order)
WHERE NOT EXISTS (SELECT 1 FROM gallery_items);

INSERT INTO events (title, news, description, event_date, event_time, image_url, location, map_iframe)
SELECT * FROM (VALUES
  ('Inauguracion del nuevo laboratorio', 'Nuevo laboratorio escolar', 'Se inauguro oficialmente el nuevo laboratorio de computacion, con planes para activarlo como apoyo tecnologico.', DATE '2024-05-15', TIME '09:00', '/img/DrH.png', 'Centro Escolar Dr. Hermogenes Alvarado', ''),
  ('Campeonato deportivo escolar', 'Campeonato regional', 'Estudiantes participaron exitosamente en actividades deportivas regionales.', DATE '2024-05-22', TIME '08:00', '/img/cancha.jpeg', 'Cancha deportiva', ''),
  ('Graduacion promocion 2024', 'Ceremonia de graduacion', 'La ceremonia de graduacion reunio a familias, docentes y estudiantes.', DATE '2024-05-30', TIME '14:00', '/img/form.jpeg', 'Salon escolar', '')
) AS seed(title, news, description, event_date, event_time, image_url, location, map_iframe)
WHERE NOT EXISTS (SELECT 1 FROM events);
