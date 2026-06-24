import { createClient } from "@/libs/supabase/server";

export default async function Home() {
  const supabase = await createClient();
  const {data, error} = await supabase.from("profiles")
  .select("*");
    console.log("profile table result", data);
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main>
      </main>
    </div>
  );
}
