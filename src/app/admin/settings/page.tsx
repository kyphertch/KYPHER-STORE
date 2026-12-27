import { AdminPage } from "@/components/admin/AdminPage";
import { Button } from "@/components/common/Button";
import { TextField } from "@/components/common/TextField";
import { saveSettings } from "@/services/admin";
import { requireAdmin } from "@/services/session";

type Props = { searchParams: Promise<{ error?: string; saved?: string }> };

export default function Page(props: Props) {
  return <AdminPage title="Store settings"><Settings {...props} /></AdminPage>;
}

async function Settings({ searchParams }: Props) {
  const supabase = await requireAdmin();
  const { error, saved } = await searchParams;
  const { data } = await supabase.from("store_settings").select("*").single();
  if (!data) throw new Error("Could not load settings.");

  return (
    <form key={data.updated_at} action={saveSettings} className="grid max-w-md gap-4">
      <TextField label="Contact phone" name="phone" defaultValue={data.contact_phone ?? ""} />
      <TextField label="Contact email" name="email" type="email" defaultValue={data.contact_email ?? ""} />
      <label><input type="checkbox" name="open" defaultChecked={data.is_open} /> Store is open for orders</label>
      <p role="status">{error ? "Could not save." : saved && "Saved."}</p>
      <Button type="submit">Save settings</Button>
    </form>
  );
}
