REVOKE EXECUTE ON FUNCTION public.get_effective_plan(UUID) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_effective_plan(UUID) TO authenticated, service_role;

REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.prevent_plan_tampering() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.update_updated_at_column() FROM PUBLIC, anon, authenticated;