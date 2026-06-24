insert into public.reservation_status (code, name, description, is_terminal)
values
  ('ACTIVE', 'Activa', 'Reserva vigente y pendiente de devolución.', false),
  ('CANCELLED', 'Cancelada', 'Reserva cancelada por el usuario o administrador.', true),
  ('COMPLETED', 'Completada', 'Reserva finalizada con devolución registrada.', true),
  ('EXPIRED', 'Vencida', 'Reserva que superó la fecha límite de devolución.', false)
on conflict (code) do update set
  name = excluded.name,
  description = excluded.description,
  is_terminal = excluded.is_terminal;

insert into public.authors (name, slug, biography, birth_date, nationality)
values
  ('Gabriel García Márquez', 'gabriel-garcia-marquez', 'Novelista colombiano reconocido por el realismo mágico.', '1927-03-06', 'Colombiana'),
  ('Isabel Allende', 'isabel-allende', 'Escritora chilena referente de la literatura latinoamericana contemporánea.', '1942-08-02', 'Chilena'),
  ('Jorge Luis Borges', 'jorge-luis-borges', 'Autor argentino influyente en cuento, ensayo y literatura fantástica.', '1899-08-24', 'Argentina'),
  ('Julio Cortázar', 'julio-cortazar', 'Escritor argentino destacado por su narrativa experimental.', '1914-08-26', 'Argentina'),
  ('Ursula K. Le Guin', 'ursula-k-le-guin', 'Autora estadounidense de ciencia ficción y fantasía especulativa.', '1929-10-21', 'Estadounidense'),
  ('Mary Shelley', 'mary-shelley', 'Autora británica considerada pionera de la ciencia ficción moderna.', '1797-08-30', 'Británica')
on conflict (slug) do update set
  name = excluded.name,
  biography = excluded.biography,
  birth_date = excluded.birth_date,
  nationality = excluded.nationality;

insert into public.categories (name, slug, description, color)
values
  ('Novela', 'novela', 'Narrativa extensa de ficción literaria.', '#2563eb'),
  ('Realismo mágico', 'realismo-magico', 'Obras que integran elementos fantásticos en contextos realistas.', '#7c3aed'),
  ('Ciencia ficción', 'ciencia-ficcion', 'Narrativas especulativas basadas en ciencia, tecnología o futuros posibles.', '#0891b2'),
  ('Fantasía', 'fantasia', 'Historias con mundos imaginarios, magia o mitologías propias.', '#9333ea'),
  ('Cuento', 'cuento', 'Narrativa breve con alta concentración temática.', '#16a34a'),
  ('Clásicos', 'clasicos', 'Obras de relevancia histórica y literaria permanente.', '#ea580c')
on conflict (slug) do update set
  name = excluded.name,
  description = excluded.description,
  color = excluded.color;

with author_refs as (
  select id, slug from public.authors
), inserted_books as (
  insert into public.books (
    author_id,
    title,
    slug,
    isbn,
    description,
    publisher,
    published_at,
    language,
    pages,
    total_copies,
    available_copies,
    is_featured
  )
  values
    ((select id from author_refs where slug = 'gabriel-garcia-marquez'), 'Cien años de soledad', 'cien-anos-de-soledad', '9780307474728', 'La historia de la familia Buendía en el mítico pueblo de Macondo.', 'Sudamericana', '1967-05-30', 'es', 417, 6, 6, true),
    ((select id from author_refs where slug = 'isabel-allende'), 'La casa de los espíritus', 'la-casa-de-los-espiritus', '9780553383805', 'Saga familiar atravesada por memoria, política y elementos sobrenaturales.', 'Plaza & Janés', '1982-01-01', 'es', 448, 4, 4, true),
    ((select id from author_refs where slug = 'jorge-luis-borges'), 'Ficciones', 'ficciones', '9780802130303', 'Colección de relatos fundamentales de la literatura universal.', 'Sur', '1944-01-01', 'es', 174, 5, 5, true),
    ((select id from author_refs where slug = 'julio-cortazar'), 'Rayuela', 'rayuela', '9788437604572', 'Novela experimental que propone múltiples formas de lectura.', 'Sudamericana', '1963-06-28', 'es', 736, 3, 3, false),
    ((select id from author_refs where slug = 'ursula-k-le-guin'), 'Los desposeídos', 'los-desposeidos', '9780061054884', 'Exploración política y social a través de mundos contrastantes.', 'Harper & Row', '1974-05-01', 'es', 387, 4, 4, false),
    ((select id from author_refs where slug = 'mary-shelley'), 'Frankenstein', 'frankenstein', '9780141439471', 'Clásico gótico sobre ciencia, creación y responsabilidad moral.', 'Lackington Hughes Harding Mavor & Jones', '1818-01-01', 'es', 280, 5, 5, true)
  on conflict (slug) do update set
    author_id = excluded.author_id,
    title = excluded.title,
    isbn = excluded.isbn,
    description = excluded.description,
    publisher = excluded.publisher,
    published_at = excluded.published_at,
    language = excluded.language,
    pages = excluded.pages,
    total_copies = excluded.total_copies,
    available_copies = excluded.available_copies,
    is_featured = excluded.is_featured
  returning id, slug
), book_refs as (
  select id, slug from inserted_books
  union
  select id, slug from public.books where slug in (
    'cien-anos-de-soledad',
    'la-casa-de-los-espiritus',
    'ficciones',
    'rayuela',
    'los-desposeidos',
    'frankenstein'
  )
), category_refs as (
  select id, slug from public.categories
)
insert into public.book_categories (book_id, category_id)
values
  ((select id from book_refs where slug = 'cien-anos-de-soledad'), (select id from category_refs where slug = 'novela')),
  ((select id from book_refs where slug = 'cien-anos-de-soledad'), (select id from category_refs where slug = 'realismo-magico')),
  ((select id from book_refs where slug = 'la-casa-de-los-espiritus'), (select id from category_refs where slug = 'novela')),
  ((select id from book_refs where slug = 'la-casa-de-los-espiritus'), (select id from category_refs where slug = 'realismo-magico')),
  ((select id from book_refs where slug = 'ficciones'), (select id from category_refs where slug = 'cuento')),
  ((select id from book_refs where slug = 'ficciones'), (select id from category_refs where slug = 'clasicos')),
  ((select id from book_refs where slug = 'rayuela'), (select id from category_refs where slug = 'novela')),
  ((select id from book_refs where slug = 'rayuela'), (select id from category_refs where slug = 'clasicos')),
  ((select id from book_refs where slug = 'los-desposeidos'), (select id from category_refs where slug = 'ciencia-ficcion')),
  ((select id from book_refs where slug = 'frankenstein'), (select id from category_refs where slug = 'ciencia-ficcion')),
  ((select id from book_refs where slug = 'frankenstein'), (select id from category_refs where slug = 'clasicos'))
on conflict (book_id, category_id) do nothing;
