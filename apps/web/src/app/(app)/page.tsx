import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { createClient } from "@/lib/supabase/server";

export default async function HomePage() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();

  return (
    <>
      <PageHeader title="Acasă" description={`Conectat ca ${data?.claims.email ?? ""}`} />
      <Card>
        <CardHeader>
          <CardTitle>Felia 0 funcționează</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          Login, navigare și PWA sunt gata. Urmează conturile și înregistrările.
        </CardContent>
      </Card>
    </>
  );
}
