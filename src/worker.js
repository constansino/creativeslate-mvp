import { jsonrepair } from "jsonrepair";

const SYSTEM_PROMPT = `You are CreativeSlate, an ad creative strategist for paid acquisition teams.

Return strict JSON with this shape:
{
  "positioning": {
    "audience": "string",
    "promise": "string",
    "offerType": "string"
  },
  "angles": [
    {
      "name": "string",
      "headline": "string",
      "primaryText": "string",
      "cta": "string",
      "creativePrompt": "string"
    }
  ],
  "landingPageBullets": ["string", "string", "string"],
  "testingPlan": ["string", "string", "string"],
  "servicePitch": {
    "offer": "string",
    "priceIdea": "string",
    "upsell": "string"
  }
}

Rules:
- Focus on direct-response ad concepts that can plausibly be tested on Meta or LinkedIn.
- Keep headlines concise and concrete.
- Make creative prompts visual, product-relevant, and non-generic.
- Return valid JSON only.`;

const APP_HTML = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>CreativeSlate</title>
    <style>
      :root {
        --bg: #f4efe8;
        --bg2: #eef4fb;
        --panel: rgba(255,255,255,0.88);
        --ink: #1a1b22;
        --muted: #666d7a;
        --line: rgba(26,27,34,0.10);
        --brand: #b2471f;
        --accent: #234f7d;
        --shadow: 0 24px 68px rgba(26,27,34,0.12);
      }
      * { box-sizing: border-box; }
      body {
        margin: 0;
        color: var(--ink);
        font-family: Georgia, "Times New Roman", serif;
        background:
          radial-gradient(circle at 12% 18%, rgba(178,71,31,0.14), transparent 24%),
          radial-gradient(circle at 84% 12%, rgba(35,79,125,0.12), transparent 24%),
          linear-gradient(135deg, var(--bg), var(--bg2));
      }
      .page { width:min(1200px, calc(100vw - 32px)); margin:0 auto; padding:24px 0 60px; }
      .hero, .panel, .card {
        background: var(--panel);
        border: 1px solid var(--line);
        box-shadow: var(--shadow);
        backdrop-filter: blur(12px);
      }
      .hero { border-radius: 32px; padding: 30px; }
      .hero-top, .row { display:flex; gap:14px; flex-wrap:wrap; align-items:center; justify-content:space-between; }
      .brand { text-transform: uppercase; letter-spacing: 0.18em; font-size: 0.9rem; }
      .chip {
        display:inline-block; padding:8px 12px; border-radius:999px;
        background: rgba(178,71,31,0.08); color: var(--brand); font-size:0.86rem;
      }
      .hero-grid { display:grid; grid-template-columns:1.02fr 0.98fr; gap:24px; align-items:end; margin-top:22px; }
      h1 { margin:12px 0; font-size:clamp(2.8rem,5vw,5.2rem); line-height:0.95; max-width:11ch; }
      .lead { color:var(--muted); max-width:58ch; line-height:1.66; }
      .points { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:12px; margin-top:22px; }
      .point {
        border-radius:20px; padding:15px;
        background: rgba(255,255,255,0.58);
        border:1px solid rgba(26,27,34,0.08);
      }
      .point strong { display:block; margin-bottom:6px; }
      .pricebox {
        border-radius:28px; padding:22px; color:#fbfaf7;
        background: linear-gradient(180deg, rgba(26,27,34,0.98), rgba(178,71,31,0.92));
      }
      .price { font-size:3rem; margin:8px 0; }
      .layout { display:grid; grid-template-columns:0.92fr 1.08fr; gap:20px; margin-top:22px; }
      .panel { border-radius:28px; padding:24px; }
      .sub { color:var(--muted); line-height:1.62; margin:0 0 18px; }
      form { display:grid; gap:14px; }
      label { display:grid; gap:8px; font-size:0.96rem; }
      textarea {
        width:100%;
        min-height:170px;
        resize:vertical;
        font:inherit;
        padding:14px 16px;
        border-radius:18px;
        border:1px solid rgba(26,27,34,0.12);
        background:rgba(255,255,255,0.92);
      }
      button, .ghost {
        appearance:none;
        border:0;
        border-radius:999px;
        padding:14px 18px;
        font:inherit;
        cursor:pointer;
      }
      button { background: var(--brand); color:white; }
      .ghost { background: rgba(35,79,125,0.08); color: var(--accent); }
      button[disabled] { opacity:0.72; cursor:progress; }
      .results { display:grid; gap:14px; }
      .card { border-radius:22px; padding:18px; }
      .mini { color:var(--muted); font-size:0.93rem; }
      .angle { margin-top:14px; padding-top:14px; border-top:1px solid rgba(26,27,34,0.08); }
      .angle:first-of-type { margin-top:0; padding-top:0; border-top:0; }
      .ad-image {
        width:100%;
        border-radius:18px;
        display:block;
        margin-top:12px;
        border:1px solid rgba(26,27,34,0.08);
      }
      ul, ol { margin:0; padding-left:20px; }
      li + li { margin-top:8px; }
      .loading, .error { display:none; }
      .loading { color: var(--accent); }
      .error { color: #8a1f1f; }
      @media (max-width: 920px) {
        .hero-grid, .layout, .points { grid-template-columns:1fr; }
        h1 { max-width:none; }
      }
    </style>
  </head>
  <body>
    <div class="page">
      <section class="hero">
        <div class="hero-top">
          <div class="brand">CreativeSlate</div>
          <div class="chip">AI ad creative pack</div>
        </div>
        <div class="hero-grid">
          <div>
            <div class="chip">Built for founders, performance marketers, growth teams</div>
            <h1>Turn product notes into ads and visuals.</h1>
            <p class="lead">CreativeSlate converts your positioning and offer into a direct-response ad pack: three testable angles, headlines, primary text, landing-page bullets, testing plan, and a generated visual. This version uses your wuju.de5.net API for both copy and image generation.</p>
            <div class="points">
              <div class="point"><strong>Useful immediately</strong><span class="mini">Go from product notes to ad concepts that can be tested the same day.</span></div>
              <div class="point"><strong>Not just copy</strong><span class="mini">Generate a real ad image instead of stopping at text output.</span></div>
              <div class="point"><strong>Easy to sell</strong><span class="mini">Package for agencies, indie founders, or growth operators.</span></div>
            </div>
          </div>
          <aside class="pricebox">
            <small>Suggested pricing</small>
            <div class="price">$59<span style="font-size:1rem">/month</span></div>
            <p class="mini" style="color:rgba(251,250,247,0.82)">Charge per workspace or by creative credits. Upsell batch generations, brand kits, and channel-specific resizing/export.</p>
          </aside>
        </div>
      </section>

      <section class="layout">
        <section class="panel">
          <h2>Build Creative Pack</h2>
          <p class="sub">Paste your product, audience, offer, and visual direction. CreativeSlate will return ad angles plus one generated visual using your image model.</p>
          <form id="creativeForm">
            <label>
              Product and campaign context
              <textarea name="notes" placeholder="We sell an AI sales assistant for agencies. Audience is agency owners with 3-20 people. Core promise is turning meeting notes into client-ready action items and follow-ups. Offer is a 14-day trial. We want creative that feels premium, editorial, and operationally sharp..." required></textarea>
            </label>
            <div class="row">
              <button id="submitBtn" type="submit">Generate Pack</button>
              <button id="demoBtn" type="button" class="ghost">Load demo brief</button>
            </div>
            <div class="loading" id="loading">Generating ad concepts and image...</div>
            <div class="error" id="error"></div>
          </form>
        </section>

        <section class="panel">
          <h2>Live Output</h2>
          <p class="sub">Text is generated with your text model. Visual is generated with grok-imagine-1.0 through your API gateway.</p>
          <div id="empty" class="results">
            <div class="card">
              <h3>No creative pack yet</h3>
              <p class="mini">Generate one to get angles, ad copy, LP bullets, testing plan, and an image.</p>
            </div>
          </div>
          <div id="results" class="results" hidden></div>
        </section>
      </section>
    </div>

    <script>
      const form = document.getElementById("creativeForm");
      const submitBtn = document.getElementById("submitBtn");
      const demoBtn = document.getElementById("demoBtn");
      const loading = document.getElementById("loading");
      const error = document.getElementById("error");
      const empty = document.getElementById("empty");
      const results = document.getElementById("results");

      demoBtn.addEventListener("click", () => {
        form.notes.value = "We sell an AI sales assistant for agencies. Audience is agency owners and account managers in 3-20 person teams. Core promise is turning messy meetings into client-ready follow-ups, action items, and next steps. Offer is a 14-day trial. We want creatives that feel premium, editorial, and operationally sharp rather than generic SaaS blue gradients.";
      });

      form.addEventListener("submit", async (event) => {
        event.preventDefault();
        submitBtn.disabled = true;
        loading.style.display = "block";
        error.style.display = "none";

        try {
          const response = await fetch("/api/generate", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify(Object.fromEntries(new FormData(form).entries()))
          });
          const data = await response.json();
          if (!response.ok) throw new Error(data.error || "Generation failed");
          render(data);
          empty.hidden = true;
          results.hidden = false;
        } catch (err) {
          error.textContent = err.message || "Unknown error";
          error.style.display = "block";
        } finally {
          submitBtn.disabled = false;
          loading.style.display = "none";
        }
      });

      function render(data) {
        const angles = (data.angles || []).map((item) => {
          const image = item.imageUrl ? '<img class="ad-image" src="' + escapeHtml(item.imageUrl) + '" alt="Generated ad visual" />' : '';
          return '<div class="angle">' +
            '<strong>' + escapeHtml(item.name || "Angle") + '</strong>' +
            '<p class="mini"><strong>Headline:</strong> ' + escapeHtml(item.headline || "") + '</p>' +
            '<p class="mini"><strong>Primary text:</strong> ' + escapeHtml(item.primaryText || "") + '</p>' +
            '<p class="mini"><strong>CTA:</strong> ' + escapeHtml(item.cta || "") + '</p>' +
            '<p class="mini"><strong>Creative prompt:</strong> ' + escapeHtml(item.creativePrompt || "") + '</p>' +
            image +
          '</div>';
        }).join("");

        const heroImage = data.generatedImageUrl
          ? '<section class="card"><h3>Generated Visual</h3><img class="ad-image" src="' + escapeHtml(data.generatedImageUrl) + '" alt="Generated ad visual" /></section>'
          : '';

        results.innerHTML = heroImage +
          '<section class="card">' +
          '<h3>Positioning</h3>' +
          '<p class="mini"><strong>Audience:</strong> ' + escapeHtml(data.positioning?.audience || "") + '</p>' +
          '<p class="mini"><strong>Promise:</strong> ' + escapeHtml(data.positioning?.promise || "") + '</p>' +
          '<p class="mini"><strong>Offer:</strong> ' + escapeHtml(data.positioning?.offerType || "") + '</p>' +
          '</section>' +
          '<section class="card">' +
          '<h3>Ad Angles</h3>' +
          (angles || "<p class='mini'>No angles returned.</p>") +
          '</section>' +
          '<section class="card">' +
          '<h3>Landing Page Bullets</h3>' +
          renderList(data.landingPageBullets) +
          '</section>' +
          '<section class="card">' +
          '<h3>Testing Plan</h3>' +
          renderList(data.testingPlan) +
          '</section>' +
          '<section class="card">' +
          '<h3>Service Packaging</h3>' +
          '<p class="mini"><strong>Offer:</strong> ' + escapeHtml(data.servicePitch?.offer || "") + '</p>' +
          '<p class="mini"><strong>Price idea:</strong> ' + escapeHtml(data.servicePitch?.priceIdea || "") + '</p>' +
          '<p class="mini"><strong>Upsell:</strong> ' + escapeHtml(data.servicePitch?.upsell || "") + '</p>' +
          '</section>';
      }

      function renderList(items = []) {
        if (!items.length) return "<p class='mini'>No items returned.</p>";
        return "<ol>" + items.map((item) => "<li>" + escapeHtml(item) + "</li>").join("") + "</ol>";
      }

      function escapeHtml(value) {
        return String(value)
          .replaceAll("&", "&amp;")
          .replaceAll("<", "&lt;")
          .replaceAll(">", "&gt;")
          .replaceAll('"', "&quot;")
          .replaceAll("'", "&#39;");
      }
    </script>
  </body>
</html>`;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if ((request.method === "GET" || request.method === "HEAD") && url.pathname === "/") {
      return new Response(APP_HTML, {
        headers: { "content-type": "text/html; charset=UTF-8" }
      });
    }

    if (request.method === "POST" && url.pathname === "/api/generate") {
      try {
        const { notes = "" } = await request.json();
        if (!notes.trim()) {
          return Response.json({ error: "Campaign context is required." }, { status: 400 });
        }
        if (!env.WUJU_API_KEY) {
          return Response.json({ error: "Missing WUJU_API_KEY secret." }, { status: 500 });
        }

        const pack = await generateCreativePack(env.WUJU_API_KEY, notes.trim());
        return Response.json(pack);
      } catch (error) {
        return Response.json(
          {
            error: "Could not generate creative pack.",
            detail: error instanceof Error ? error.message : String(error)
          },
          { status: 500 }
        );
      }
    }

    return new Response(`Not found: ${request.method} ${url.pathname}`, { status: 404 });
  }
};

async function generateCreativePack(apiKey, notes) {
  const completion = await fetch("https://wuju.de5.net/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "content-type": "application/json"
    },
    body: JSON.stringify({
      model: "gpt-5.1-codex",
      temperature: 0.7,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: `Build a CreativeSlate pack from this campaign context:\n\n${notes}` }
      ]
    })
  });

  if (!completion.ok) {
    throw new Error(`Text model failed: ${completion.status} ${await completion.text()}`);
  }

  const completionJson = await completion.json();
  const raw = completionJson?.choices?.[0]?.message?.content || "{}";
  const parsed = normalizePack(JSON.parse(jsonrepair(raw)));

  let generatedImageUrl = "";
  if (parsed.angles.length) {
    generatedImageUrl = await generateImage(apiKey, parsed.angles[0].creativePrompt);
    parsed.angles[0].imageUrl = generatedImageUrl;
  }

  parsed.generatedImageUrl = generatedImageUrl;

  return parsed;
}

async function generateImage(apiKey, prompt) {
  const response = await fetch("https://wuju.de5.net/v1/images/generations", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "content-type": "application/json"
    },
    body: JSON.stringify({
      model: "grok-imagine-1.0",
      prompt
    })
  });

  if (!response.ok) {
    throw new Error(`Image model failed: ${response.status} ${await response.text()}`);
  }

  const json = await response.json();
  const item = json?.data?.[0] || json?.result || {};
  if (item?.url) return item.url;
  if (item?.b64_json) return `data:image/png;base64,${item.b64_json}`;
  if (json?.url) return json.url;
  return "";
}

function normalizePack(value) {
  const packet = Array.isArray(value)
    ? value.find((item) => item && typeof item === "object" && !Array.isArray(item)) || {}
    : value;
  const angles = Array.isArray(packet?.angles) ? packet.angles.slice(0, 3) : [];

  return {
    generatedImageUrl: packet?.generatedImageUrl || "",
    positioning: {
      audience: packet?.positioning?.audience || "Founders and marketers",
      promise: packet?.positioning?.promise || "A clearer, more compelling value proposition",
      offerType: packet?.positioning?.offerType || "Trial or demo"
    },
    angles: angles.length ? angles : [
      {
        name: "Operational Relief",
        headline: "Turn messy work into clean output",
        primaryText: "Show how the product removes a recurring operational pain the buyer already feels.",
        cta: "Start free",
        creativePrompt: "Editorial ad image showing a founder or operator moving from cluttered workflow to a clean, premium dashboard, warm neutral palette, modern product-focused composition"
      }
    ],
    landingPageBullets: Array.isArray(packet?.landingPageBullets) && packet.landingPageBullets.length ? packet.landingPageBullets : [
      "Clarify the painful before-state in concrete terms.",
      "Show the transformed after-state with one believable promise.",
      "Reduce friction with a simple trial or demo CTA."
    ],
    testingPlan: Array.isArray(packet?.testingPlan) && packet.testingPlan.length ? packet.testingPlan : [
      "Test one pain-led angle against one outcome-led angle.",
      "Keep the offer constant while rotating headline and visual.",
      "Review CTR and landing-page conversion before widening spend."
    ],
    servicePitch: {
      offer: packet?.servicePitch?.offer || "AI ad creative pack generator using text and image models",
      priceIdea: packet?.servicePitch?.priceIdea || "$59/month or pay-per-creative credits",
      upsell: packet?.servicePitch?.upsell || "Brand kits, batch exports, channel-specific resizing, and video prompt packs"
    }
  };
}
