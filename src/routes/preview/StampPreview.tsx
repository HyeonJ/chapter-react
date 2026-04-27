import { useState } from "react";
import Stamp from "../../components/ui/Stamp";

const ROTATIONS = [-6, -3, 0, 4, 6] as const;
const VARIANTS = ["terracotta", "butter", "muted"] as const;

const VARIANT_BG: Record<string, string> = {
  terracotta: "var(--bg)",
  butter: "var(--bg-sunken)",
  muted: "var(--bg-soft)",
};

export default function StampPreview() {
  const [animKey, setAnimKey] = useState(0);

  return (
    <main
      style={{
        fontFamily: "var(--font-body)",
        background: "var(--bg)",
        minHeight: "100vh",
        padding: "48px 32px",
        color: "var(--ink)",
      }}
    >
      <h1
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: 800,
          fontSize: "var(--text-h1)",
          letterSpacing: "var(--ls-head)",
          color: "var(--ink)",
          marginBottom: "8px",
        }}
      >
        Stamp
      </h1>
      <p
        style={{
          fontSize: "var(--text-caption)",
          color: "var(--muted)",
          marginBottom: "48px",
          letterSpacing: "var(--ls-label)",
          textTransform: "uppercase",
        }}
      >
        Signature achievement badge · brand-spec §10 · max 1–2 per screen
      </p>

      {/* 3 variants × 5 rotations grid */}
      {VARIANTS.map((variant) => (
        <section
          key={variant}
          style={{ marginBottom: "48px" }}
          aria-label={`${variant} variant`}
        >
          <h2
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "var(--text-data)",
              color: "var(--muted)",
              textTransform: "uppercase",
              letterSpacing: "var(--ls-label)",
              marginBottom: "24px",
            }}
          >
            variant=&ldquo;{variant}&rdquo;
          </h2>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "40px",
              alignItems: "center",
              background: VARIANT_BG[variant],
              borderRadius: "var(--radius-card)",
              border: "1px solid var(--line)",
              padding: "32px 40px",
            }}
          >
            {ROTATIONS.map((rot) => (
              <div
                key={rot}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "16px",
                }}
              >
                <Stamp variant={variant} rotation={rot}>
                  {variant === "terracotta" ? "PASS" : variant === "butter" ? "NEW" : "DONE"}
                </Stamp>
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "var(--text-data)",
                    color: "var(--muted)",
                    letterSpacing: "var(--ls-data)",
                  }}
                >
                  {rot > 0 ? `+${rot}` : rot}°
                </span>
              </div>
            ))}

            {/* Additional label samples */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "16px",
              }}
            >
              <Stamp variant={variant} rotation={4}>
                2 / 3
              </Stamp>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "var(--text-data)",
                  color: "var(--muted)",
                  letterSpacing: "var(--ls-data)",
                }}
              >
                2 / 3
              </span>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "16px",
              }}
            >
              <Stamp variant={variant} rotation={-3}>
                BESTSELLER
              </Stamp>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "var(--text-data)",
                  color: "var(--muted)",
                  letterSpacing: "var(--ls-data)",
                }}
              >
                long label
              </span>
            </div>
          </div>
        </section>
      ))}

      {/* animateOnMount demo */}
      <section aria-label="animateOnMount demo" style={{ marginBottom: "48px" }}>
        <h2
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "var(--text-data)",
            color: "var(--muted)",
            textTransform: "uppercase",
            letterSpacing: "var(--ls-label)",
            marginBottom: "24px",
          }}
        >
          animateOnMount=true
        </h2>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "24px",
            background: "var(--bg-soft)",
            borderRadius: "var(--radius-card)",
            border: "1px solid var(--line)",
            padding: "32px 40px",
          }}
        >
          <p style={{ fontSize: "var(--text-caption)", color: "var(--muted)" }}>
            Mount 시 scale(0.8) rotate(0) → scale(1) rotate(4deg) with --ease-bounce
          </p>

          <div style={{ display: "flex", gap: "32px", alignItems: "center", flexWrap: "wrap" }}>
            <Stamp key={animKey} animateOnMount rotation={4}>
              PASS
            </Stamp>
            <Stamp key={animKey + 100} animateOnMount rotation={-3} variant="butter">
              NEW
            </Stamp>
            <Stamp key={animKey + 200} animateOnMount rotation={6} variant="muted">
              DONE
            </Stamp>
          </div>

          <button
            type="button"
            onClick={() => setAnimKey((k) => k + 1)}
            style={{
              alignSelf: "flex-start",
              padding: "8px 16px",
              borderRadius: "var(--radius-pill)",
              border: "1.5px solid var(--terra)",
              color: "var(--terra)",
              background: "transparent",
              fontFamily: "var(--font-body)",
              fontSize: "var(--text-caption)",
              fontWeight: 600,
              cursor: "pointer",
              letterSpacing: "var(--ls-label)",
              textTransform: "uppercase",
            }}
          >
            Replay animation
          </button>
        </div>
      </section>

      {/* Clamping demo */}
      <section aria-label="rotation clamping demo">
        <h2
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "var(--text-data)",
            color: "var(--muted)",
            textTransform: "uppercase",
            letterSpacing: "var(--ls-label)",
            marginBottom: "24px",
          }}
        >
          Rotation clamp [-6, +6] — out-of-range inputs
        </h2>

        <div
          style={{
            display: "flex",
            gap: "40px",
            flexWrap: "wrap",
            alignItems: "center",
            background: "var(--bg-soft)",
            borderRadius: "var(--radius-card)",
            border: "1px solid var(--line)",
            padding: "32px 40px",
          }}
        >
          {([-20, -10, -6, 0, 6, 10, 20] as const).map((rot) => (
            <div
              key={rot}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "12px",
              }}
            >
              <Stamp rotation={rot}>TEST</Stamp>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "var(--text-data)",
                  color: "var(--muted)",
                }}
              >
                input: {rot}
              </span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
