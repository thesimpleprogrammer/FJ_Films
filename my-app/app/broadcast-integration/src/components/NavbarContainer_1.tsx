import { createClient } from "@/utils/supabase/server";
import Navbar from "@/app/src/components/Navbar";

export default async function NavbarContainer() {
  const supabase = await createClient();
  const { data: user_page } = await supabase.auth.getUser();

  const links = [
    { name: "Projects", url: "#projects" },
    { name: "Events", url: "#events" },
    { name: "Press", url: "#press" },
    { name: "Contact", url: "#contact" },
  ];
  return (
    <>
      <Navbar user_page={user_page} links={links} title={"Broadcast Integration"} />
      {/* spacer: the navbar is fixed, so it would cover the hero */}
      <div className="h-32" />
    </>
  );
}

