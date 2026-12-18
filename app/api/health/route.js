export const dynamic = "force-dynamic";

export function GET() {
  // Read public variables at request time to avoid Next.js build-time inlining.
  const env = process.env;

  return Response.json(
    {
      ok: true,
      app: "lineator-prompt-machine",
      hasSupabaseUrl: Boolean(env.NEXT_PUBLIC_SUPABASE_URL),
      hasSupabaseAnonKey: Boolean(env.NEXT_PUBLIC_SUPABASE_ANON_KEY),
      hasSupabaseServiceRoleKey: Boolean(env.SUPABASE_SERVICE_ROLE_KEY),
      hasAnthropicApiKey: Boolean(env.ANTHROPIC_API_KEY),
      hasStripeSecretKey: Boolean(env.STRIPE_SECRET_KEY),
      hasStripeWebhookSecret: Boolean(env.STRIPE_WEBHOOK_SECRET),
      hasStripePublishableKey: Boolean(env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY),
    },
    {
      status: 200,
      headers: { "Cache-Control": "no-store" },
    },
  );
}
