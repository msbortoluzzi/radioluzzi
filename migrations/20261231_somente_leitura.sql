-- Deixa o banco somente para leitura para quem usa a chave pública do site.
-- Não apaga nenhum dado. O painel do Supabase continua podendo editar tudo.
-- Rodar no Supabase: SQL Editor > colar tudo > Run.

begin;

-- 1. Visitantes não leem nem alteram nenhuma tabela...
revoke all on all tables in schema public from anon, authenticated;

-- 2. ...exceto ler a lista de links, a única tabela que o site usa hoje.
grant usage on schema public to anon, authenticated;
grant select on public.links to anon, authenticated;

-- 3. Nem chamam funções que gravam dados (ex.: contador de uso das frases).
revoke execute on all functions in schema public from public, anon, authenticated;

-- 4. Tabelas criadas no futuro também nascem fechadas.
alter default privileges in schema public revoke all on tables from anon, authenticated;

commit;
