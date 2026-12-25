import { ApplicationsList } from "@/components/applications-list";
import { RequireAuth } from "@/components/auth/require-auth";

export default function ApplicationsPage() {
  return (
    <RequireAuth redirectTo="/applications">
      <main className="mx-auto w-full max-w-3xl px-4 py-12">
        <h1 className="text-2xl font-semibold text-foreground">Your applications</h1>
        <p className="mt-2 text-sm text-muted">Applications submitted with your BitnBolt account email.</p>
        <div className="mt-8">
          <ApplicationsList />
        </div>
      </main>
    </RequireAuth>
  );
}
