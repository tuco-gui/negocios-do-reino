create table if not exists migration_private.business_lookup_quota(day date not null, user_id uuid not null, requests integer not null default 0, primary key(day,user_id));
revoke all on migration_private.business_lookup_quota from public,anon,authenticated;
create or replace function public.reserve_business_lookup() returns boolean language plpgsql security definer set search_path='' as $$
declare uid uuid:=auth.uid(); today date:=(now() at time zone 'America/Sao_Paulo')::date; total integer; personal integer;
begin
if uid is null or migration_private.member_email() is null then return false; end if;
perform pg_catalog.pg_advisory_xact_lock(7048931);
select coalesce(sum(requests),0) into total from migration_private.business_lookup_quota where day=today;
select coalesce(max(requests),0) into personal from migration_private.business_lookup_quota where day=today and user_id=uid;
if total>=100 or personal>=8 then return false; end if;
insert into migration_private.business_lookup_quota(day,user_id,requests) values(today,uid,1) on conflict(day,user_id) do update set requests=business_lookup_quota.requests+1;
delete from migration_private.business_lookup_quota where day<today-7;
return true;
end $$;
revoke all on function public.reserve_business_lookup() from public,anon;
grant execute on function public.reserve_business_lookup() to authenticated;