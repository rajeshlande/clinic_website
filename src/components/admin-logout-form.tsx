export default function AdminLogoutForm({ action }: { action: string }) {
  return (
    <form action={action} method="post">
      <button type="submit" className="rounded-lg border border-line px-3 py-2 text-xs font-semibold text-ink hover:border-brand hover:text-brand">Sign out</button>
    </form>
  );
}
