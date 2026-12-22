import { db } from "@/lib/supabase";
import { setUserRole } from "./actions";

type ProfileRow = {
  user_id: string;
  display_name: string;
  role: string;
  created_at: string;
};

const ROLE_BADGE: Record<string, string> = {
  admin:   "bg-red/10 text-red",
  teacher: "bg-ok/10 text-ok",
  student: "bg-rule text-muted",
};

export default async function AdminPage() {
  const supabase = db();
  const { data: profiles } = supabase
    ? await supabase
        .from("profiles")
        .select("user_id, display_name, role, created_at")
        .order("created_at", { ascending: false })
        .limit(300)
    : { data: null };

  const rows = (profiles ?? []) as ProfileRow[];

  return (
    <section className="py-8">
      <h1 className="text-2xl font-bold">Users</h1>
      <p className="mt-1 text-sm text-muted">{rows.length} registered account{rows.length !== 1 ? "s" : ""}</p>

      <div className="mt-6 overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b border-rule text-left text-xs uppercase tracking-wide text-muted">
              <th className="pb-2 pr-4 font-bold">Display name</th>
              <th className="pb-2 pr-4 font-bold">Current role</th>
              <th className="pb-2 pr-4 font-bold">Joined</th>
              <th className="pb-2 font-bold">Change role</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((p) => (
              <tr key={p.user_id} className="border-b border-rule/50">
                <td className="py-3 pr-4">
                  <span className="font-bold">{p.display_name || <span className="italic text-muted">—</span>}</span>
                  <span className="ml-2 font-mono text-xs text-muted">{p.user_id.slice(0, 8)}</span>
                </td>
                <td className="py-3 pr-4">
                  <span className={`rounded px-1.5 py-0.5 text-xs font-bold ${ROLE_BADGE[p.role] ?? "bg-rule text-muted"}`}>
                    {p.role}
                  </span>
                </td>
                <td className="py-3 pr-4 text-muted">
                  {new Date(p.created_at).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" })}
                </td>
                <td className="py-3">
                  <form action={setUserRole} className="flex items-center gap-2">
                    <input type="hidden" name="userId" value={p.user_id} />
                    <select
                      name="role"
                      defaultValue={p.role}
                      className="rounded border border-rule bg-sheet px-2 py-1 text-xs"
                    >
                      <option value="student">student</option>
                      <option value="teacher">teacher</option>
                      <option value="admin">admin</option>
                    </select>
                    <button
                      type="submit"
                      className="rounded bg-ink px-3 py-1 text-xs font-bold text-paper hover:opacity-80"
                    >
                      Save
                    </button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 && (
          <p className="mt-6 text-muted">No users found.</p>
        )}
      </div>
    </section>
  );
}
