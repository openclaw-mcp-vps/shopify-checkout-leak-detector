export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";
  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Shopify Analytics
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Find Where Customers<br />
          <span className="text-[#58a6ff]">Abandon Your Checkout</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Connect your Shopify store in minutes. Get heatmaps, friction point analysis, and actionable insights to recover lost revenue — automatically.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Recovering Revenue →
        </a>
        <p className="mt-3 text-xs text-[#8b949e]">$19/mo · Cancel anytime · No credit card to try</p>
      </section>

      {/* Features strip */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-20">
        {[
          { icon: "🔥", title: "Checkout Heatmaps", desc: "See exactly where buyers hesitate or drop off on every checkout step." },
          { icon: "⚡", title: "Friction Alerts", desc: "Get notified when a checkout step's abandonment rate spikes above your threshold." },
          { icon: "📈", title: "Revenue Recovery", desc: "Prioritize fixes by estimated monthly revenue impact, not just raw drop-off counts." }
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-2">{f.icon}</div>
            <h3 className="text-white font-semibold mb-1">{f.title}</h3>
            <p className="text-sm text-[#8b949e]">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 max-w-sm mx-auto text-center">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">$19</p>
          <p className="text-[#8b949e] text-sm mb-6">/month · billed monthly</p>
          <ul className="text-left space-y-2 mb-8">
            {[
              "Unlimited checkout event tracking",
              "Interactive step-by-step heatmaps",
              "Friction point alerts via email",
              "Revenue impact estimates",
              "Shopify webhook integration",
              "30-day data retention"
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] mt-0.5">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors text-sm"
          >
            Get Started — $19/mo
          </a>
          <p className="mt-3 text-xs text-[#8b949e]">Cancel anytime. No lock-in.</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "How does it connect to my Shopify store?",
              a: "After subscribing, you'll get a webhook URL and API key to paste into your Shopify admin. Setup takes under 5 minutes and requires no code changes."
            },
            {
              q: "What counts as a checkout abandonment event?",
              a: "Any session that reaches the checkout page but does not complete a purchase within 2 hours is tracked as an abandonment, segmented by the last step reached."
            },
            {
              q: "Do I need a minimum revenue or order volume?",
              a: "The tool is most useful for stores doing $10k+/mo, but there's no hard minimum. You'll just need enough checkout sessions to generate statistically meaningful heatmap data."
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <p className="text-white font-semibold mb-2">{item.q}</p>
              <p className="text-sm text-[#8b949e]">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#8b949e] border-t border-[#30363d] pt-8">
        © {new Date().getFullYear()} Checkout Leak Detector · Built for Shopify store owners
      </footer>
    </main>
  );
}
