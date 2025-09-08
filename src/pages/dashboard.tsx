// src/pages/Dashboard.tsx
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";

export default function Dashboard() {
  return (
    <main className="max-w-5xl mx-auto px-6 py-10">
      {/* <h1 className="text-3xl font-bold mb-6">Mini Store Dashboard</h1> */}

      {/* Statistik singkat */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardHeader>
            <CardTitle>Total Products</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold">-</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Total Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold">Rp -</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Best Seller</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg font-medium">-</p>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}
