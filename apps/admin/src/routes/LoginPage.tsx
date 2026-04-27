import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useLogin } from "@chapter/api-client/react";
import { Lockup, Button, Input, Card } from "@chapter/ui";

interface LocationState {
  readonly from?: string;
}

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as LocationState | null)?.from ?? "/admin/dashboard";

  const [email, setEmail] = useState("admin@chapter.kr");
  const [password, setPassword] = useState("admin1234");
  const login = useLogin();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    login.mutate(
      { email, password },
      {
        onSuccess: () => navigate(from, { replace: true }),
      },
    );
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "var(--bg)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
      }}
    >
      <Card elevation="2" padding="lg" surface="default">
        <div
          style={{
            width: 360,
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          <header style={{ textAlign: "center", marginBottom: 8 }}>
            <Lockup size="md" />
            <h1
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 800,
                fontSize: 24,
                marginTop: 16,
                marginBottom: 4,
                color: "var(--ink)",
              }}
            >
              관리자 로그인
            </h1>
            <p style={{ fontSize: "var(--text-caption)", color: "var(--muted)", margin: 0 }}>
              dev fixture: admin@chapter.kr / admin1234
            </p>
          </header>

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div>
              <label
                htmlFor="login-email"
                style={{
                  display: "block",
                  fontSize: "var(--text-caption)",
                  color: "var(--ink-soft)",
                  marginBottom: 4,
                  fontWeight: 600,
                }}
              >
                이메일
              </label>
              <Input
                id="login-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@chapter.kr"
                aria-label="이메일"
              />
            </div>
            <div>
              <label
                htmlFor="login-password"
                style={{
                  display: "block",
                  fontSize: "var(--text-caption)",
                  color: "var(--ink-soft)",
                  marginBottom: 4,
                  fontWeight: 600,
                }}
              >
                비밀번호
              </label>
              <Input
                id="login-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="비밀번호"
                aria-label="비밀번호"
              />
            </div>
            {login.isError && (
              <p style={{ color: "var(--terra)", fontSize: "var(--text-caption)", margin: 0 }}>
                {login.error.message}
              </p>
            )}
            <Button
              variant="primary"
              size="lg"
              fullWidth
              type="submit"
              disabled={login.isPending}
            >
              {login.isPending ? "로그인 중…" : "로그인"}
            </Button>
          </form>
        </div>
      </Card>
    </main>
  );
}
