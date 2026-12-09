begin;

create table if not exists public.site_messages (
  id uuid primary key default gen_random_uuid(),
  channel text not null check (channel in ('open', 'direct')),
  sender_name text not null default 'Anonymous'
    check (char_length(btrim(sender_name)) between 1 and 32),
  body text not null
    check (char_length(btrim(body)) between 1 and 400),
  contact text
    check (contact is null or char_length(btrim(contact)) <= 120),
  is_owner boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.site_messages enable row level security;
revoke all on public.site_messages from public, anon, authenticated;

create index if not exists site_messages_open_recent_idx
  on public.site_messages (created_at desc, id desc)
  where channel = 'open';

create index if not exists site_messages_direct_recent_idx
  on public.site_messages (created_at desc, id desc)
  where channel = 'direct';

create or replace function public.get_open_messages(limit_count int default 60)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(
    (
      select jsonb_agg(
        jsonb_build_object(
          'id', m.id,
          'sender_name', m.sender_name,
          'body', m.body,
          'is_owner', m.is_owner,
          'created_at', m.created_at
        )
        order by m.created_at asc, m.id asc
      )
      from (
        select id, sender_name, body, is_owner, created_at
        from public.site_messages
        where channel = 'open'
        order by created_at desc, id desc
        limit greatest(1, least(coalesce(limit_count, 60), 100))
      ) m
    ),
    '[]'::jsonb
  );
$$;

create or replace function public.post_site_message(
  msg_id uuid,
  msg_channel text,
  msg_sender text,
  msg_body text,
  msg_contact text default null
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  clean_channel text := lower(btrim(coalesce(msg_channel, '')));
  clean_sender text := coalesce(nullif(btrim(coalesce(msg_sender, '')), ''), 'Anonymous');
  clean_body text := btrim(coalesce(msg_body, ''));
  clean_contact text := nullif(btrim(coalesce(msg_contact, '')), '');
  inserted public.site_messages%rowtype;
begin
  if clean_channel not in ('open', 'direct') then
    raise exception 'Invalid channel';
  end if;

  if char_length(clean_body) < 1 or char_length(clean_body) > 400 then
    raise exception 'Message must be 1 to 400 characters';
  end if;

  if char_length(clean_sender) > 32 then
    clean_sender := left(clean_sender, 32);
  end if;

  if clean_contact is not null and char_length(clean_contact) > 120 then
    clean_contact := left(clean_contact, 120);
  end if;

  insert into public.site_messages (id, channel, sender_name, body, contact)
  values (coalesce(msg_id, gen_random_uuid()), clean_channel, clean_sender, clean_body, clean_contact)
  on conflict (id) do update set id = excluded.id
  returning * into inserted;

  return jsonb_build_object(
    'id', inserted.id,
    'channel', inserted.channel,
    'sender_name', inserted.sender_name,
    'body', inserted.body,
    'is_owner', inserted.is_owner,
    'created_at', inserted.created_at
  );
end;
$$;

revoke execute on function public.get_open_messages(int) from public, anon, authenticated;
revoke execute on function public.post_site_message(uuid, text, text, text, text) from public, anon, authenticated;
grant execute on function public.get_open_messages(int) to anon, authenticated;
grant execute on function public.post_site_message(uuid, text, text, text, text) to anon, authenticated;

commit;
