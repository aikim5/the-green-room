import { supabase } from '@/app/lib/supabaseClient';

export default async function Home() {
  const { data: gardens, error } = await supabase
    .from('gardens')
    .select('id,name,is_locked,created_at')
    .limit(1);

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold">The Green Room 🌿</h1>
      {error && <pre className="text-red-600">{String(error.message)}</pre>}
      <pre className="mt-4 rounded bg-stone p-4 text-sm">{JSON.stringify(gardens, null, 2)}</pre>
    </main>
  );
}
