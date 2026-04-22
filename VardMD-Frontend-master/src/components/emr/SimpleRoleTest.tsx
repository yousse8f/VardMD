/**
 * Simple test component to debug the white screen issue
 */
export function SimpleRoleTest() {
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-4">Role Dashboard Test</h1>
        <p className="text-lg text-muted-foreground">
          If you can see this, the routing is working!
        </p>
        <div className="mt-8 p-6 bg-card border rounded-lg">
          <h2 className="text-2xl font-semibold mb-2">Status: ✅ Working</h2>
          <p>The EMR portal is loading correctly.</p>
        </div>
      </div>
    </div>
  );
}
