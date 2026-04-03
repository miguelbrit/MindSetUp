-- Respaldo de la base de datos MindSetUp
-- Última actualización: 2026-04-03

-- Extensiones
-- CREATE EXTENSION IF NOT EXISTS pgcrypto WITH SCHEMA extensions;
-- CREATE EXTENSION IF NOT EXISTS "uuid-ossp" WITH SCHEMA extensions;

-- Tablas
CREATE TABLE IF NOT EXISTS public.frases (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  categoria text,
  contenido text,
  autor text DEFAULT 'Anónimo'::text,
  idioma text DEFAULT 'es'::text,
  creado_en timestamp with time zone DEFAULT now(),
  CONSTRAINT frases_pkey PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS public.perfiles_usuarios (
  usuario_id uuid NOT NULL,
  tokens_sabiduria bigint DEFAULT 50,
  frases_favoritas jsonb DEFAULT '[]'::jsonb,
  idioma_preferido text DEFAULT 'es'::text,
  actualizado_en timestamp with time zone DEFAULT now(),
  CONSTRAINT perfiles_usuarios_pkey PRIMARY KEY (usuario_id),
  CONSTRAINT perfiles_usuarios_usuario_id_fkey FOREIGN KEY (usuario_id) REFERENCES auth.users (id)
);

-- RLS (Row Level Security)
ALTER TABLE public.frases ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.perfiles_usuarios ENABLE ROW LEVEL SECURITY;

-- Políticas para frases
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Cualquiera puede leer frases' AND tablename = 'frases') THEN
        CREATE POLICY "Cualquiera puede leer frases" ON public.frases FOR SELECT USING (true);
    END IF;
END $$;

-- Políticas para perfiles_usuarios
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Inserción automática al registrarse' AND tablename = 'perfiles_usuarios') THEN
        CREATE POLICY "Inserción automática al registrarse" ON public.perfiles_usuarios FOR INSERT WITH CHECK (auth.uid() = usuario_id);
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Usuarios solo actualizan su propio perfil' AND tablename = 'perfiles_usuarios') THEN
        CREATE POLICY "Usuarios solo actualizan su propio perfil" ON public.perfiles_usuarios FOR UPDATE USING (auth.uid() = usuario_id);
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Usuarios solo ven su propio perfil' AND tablename = 'perfiles_usuarios') THEN
        CREATE POLICY "Usuarios solo ven su propio perfil" ON public.perfiles_usuarios FOR SELECT USING (auth.uid() = usuario_id);
    END IF;
END $$;

-- Datos de frases (Total: 32 frases)
INSERT INTO public.frases (id, categoria, contenido, autor, idioma, creado_en) VALUES
('85629515-1bdc-40fb-a9f0-4db38f48a54a', 'tiburon', 'Tu ambición debe ser más grande que tu miedo.', 'MindSetUp', 'es', '2026-04-02 20:48:45.349778+00'),
('39b7d472-53aa-43c2-9ac4-1ea743b5030f', 'tiburon', 'Your ambition must be greater than your fear.', 'MindSetUp', 'en', '2026-04-02 20:48:45.349778+00'),
('4fbf8ee6-b84a-4895-b7b6-61e7add14e64', 'tiburon', 'Sua ambição deve ser maior que o seu medo.', 'MindSetUp', 'pt', '2026-04-02 20:48:45.349778+00'),
('d884dbd7-f248-4ec7-a088-0dc226b53270', 'tiburon', 'La tua ambizione deve essere più grande della tua paura.', 'MindSetUp', 'it', '2026-04-02 20:48:45.349778+00'),
('c58518cb-4e0e-470c-9657-d87fc3ba8f5d', 'estoicismo', 'No es que tengamos poco tiempo, sino que perdemos mucho.', 'Séneca', 'es', '2026-04-03 00:20:00.256122+00'),
('f7e02711-a5b7-4c83-af4d-0885b889a949', 'estoicismo', 'It is not that we have a short time to live, but that we waste a lot of it.', 'Seneca', 'en', '2026-04-03 00:20:00.256122+00'),
('3293c556-d3b6-4c15-aef5-84758246304a', 'estoicismo', 'Não es que tenhamos pouco tempo, mas que perdemos muito.', 'Sêneca', 'pt', '2026-04-03 00:20:00.256122+00'),
('778c3834-0430-4882-857f-d20c837f356b', 'estoicismo', 'Non è che abbiamo poco tempo, mas che ne perdiamo molto.', 'Seneca', 'it', '2026-04-03 00:20:00.256122+00'),
('37bd4235-237f-4abf-ab24-1635b91231ee', 'estoicismo', 'La felicidad de tu vida depende de la calidad de tus pensamientos.', 'Marco Aurelio', 'es', '2026-04-03 00:20:00.256122+00'),
('d498368f-c547-4028-8553-4a03a09244a0', 'estoicismo', 'The happiness of your life depends upon the quality of your thoughts.', 'Marcus Aurelius', 'en', '2026-04-03 00:20:00.256122+00'),
('2e73690d-0380-481e-b602-3dc967fca8db', 'estoicismo', 'A felicidade de sua vida depende da qualidade de seus pensamentos.', 'Marco Aurélio', 'pt', '2026-04-03 00:20:00.256122+00'),
('3ff267ce-9830-418e-af84-55cbbc8d23ba', 'estoicismo', 'La felicità della tua vita dipende dalla qualità dei tuoi pensieri.', 'Marco Aurelio', 'it', '2026-04-03 00:20:00.256122+00'),
('c2336cf1-59e8-412b-ac2d-36de8c6146dc', 'amor', 'El amor es la única fuerza capaz de transformar a un enemigo en un amigo.', 'Martin Luther King Jr.', 'es', '2026-04-03 00:20:00.256122+00'),
('a86af5d3-e239-431f-84b9-a9226670ff86', 'amor', 'Love is the only force capable of transforming an enemy into a friend.', 'Martin Luther King Jr.', 'en', '2026-04-03 00:20:00.256122+00'),
('ddbf1e51-978c-4136-8ed4-152890b0e9e6', 'amor', 'O amor é a única força capaz de transformar um inimigo num amigo.', 'Martin Luther King Jr.', 'pt', '2026-04-03 00:20:00.256122+00'),
('92b682f4-1fad-412b-8a04-97874ef919e0', 'amor', 'L''amore è l''unica forza capace di trasformare un nemico in un amico.', 'Martin Luther King Jr.', 'it', '2026-04-03 00:20:00.256122+00'),
('3f9673d3-d580-44b8-9dd1-d820ac761490', 'amor', 'Donde hay amor hay vida.', 'Mahatma Gandhi', 'es', '2026-04-03 00:20:00.256122+00'),
('b69c3721-063b-481d-899a-10e14621189f', 'amor', 'Where there is love there is life.', 'Mahatma Gandhi', 'en', '2026-04-03 00:20:00.256122+00'),
('73835205-2afe-4640-80a7-40c4a8e3a99a', 'amor', 'Onde há amor há vida.', 'Mahatma Gandhi', 'pt', '2026-04-03 00:20:00.256122+00'),
('1874e8c0-d9fd-48fa-805f-f8ee326340b7', 'amor', 'Dove c''è amore c''è vita.', 'Mahatma Gandhi', 'it', '2026-04-03 00:20:00.256122+00'),
('76404354-2b12-40d3-afb3-567980ba638a', '21dias', 'Somos lo que hacemos repetidamente. La excelencia no es un acto, sino un hábito.', 'Aristóteles', 'es', '2026-04-03 00:20:00.256122+00'),
('27106ccc-f00d-4296-ba14-76069e4da6b2', '21dias', 'We are what we repeatedly do. Excellence, then, is not an act, but a habit.', 'Aristotle', 'en', '2026-04-03 00:20:00.256122+00'),
('2d3f2032-a563-427e-b66e-81efc8491b9e', '21dias', 'Somos o que fazemos repetidamente. A excelência não é um ato, mas um hábito.', 'Aristóteles', 'pt', '2026-04-03 00:20:00.256122+00'),
('5a52f88e-9aa6-44dc-b65a-15223f61477d', '21dias', 'Siamo ciò que facciamo ripetutamente. L''eccellenza non è un atto, ma un''abitudine.', 'Aristotele', 'it', '2026-04-03 00:20:00.256122+00'),
('079310cf-1309-462f-9ef2-e391d407b9b5', '21dias', 'La disciplina es el puente entre las metas y los logros.', 'Jim Rohn', 'es', '2026-04-03 00:20:00.256122+00'),
('90473dfd-914d-4950-890c-763d3a12fcb7', '21dias', 'Discipline is the bridge between goals and accomplishment.', 'Jim Rohn', 'en', '2026-04-03 00:20:00.256122+00'),
('36055d0a-869c-4af8-99af-c11338f699ff', '21dias', 'A disciplina é a ponte entre as metas e as realizações.', 'Jim Rohn', 'pt', '2026-04-03 00:20:00.256122+00'),
('3c1ea759-7165-443a-a79a-682cbf49d777', '21dias', 'La disciplina è il ponte tra gli obiettivi e i risultati.', 'Jim Rohn', 'it', '2026-04-03 00:20:00.256122+00'),
('a3cb4469-ca27-4d90-9e52-098ba620f80c', 'tiburon', 'Los ganadores se enfocan en ganar. Los perdedores se enfocan en los ganadores.', 'Anónimo', 'es', '2026-04-03 00:20:00.256122+00'),
('87f67baf-4dd1-4639-bb87-0b4fca8176f1', 'tiburon', 'Winners focus on winning. Losers focus on winners.', 'Anonymous', 'en', '2026-04-03 00:20:00.256122+00'),
('d3667187-990e-45a7-bec4-9002dcb9114f', 'tiburon', 'Os vencedores focam em vencer. Os perdedores focam nos vencedores.', 'Anônimo', 'pt', '2026-04-03 00:20:00.256122+00'),
('649fd5c5-97f3-4c00-bae1-d8f83060ff49', 'tiburon', 'I vincitori si concentrano sulla vittoria. I perdenti si concentrano sui vincitori.', 'Anonimo', 'it', '2026-04-03 00:20:00.256122+00')
ON CONFLICT (id) DO NOTHING;
