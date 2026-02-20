"use client";

import { useState, useId } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

// ─── Animated blob background (same as Desktop) ────────────────────────────
function Wallpaper() {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, #0a0a2e 0%, #1a0a3a 20%, #0d1b3e 40%, #0a2a4a 60%, #051a38 80%, #0a0a20 100%)",
        }}
      />
      <div
        className="absolute w-[800px] h-[800px] rounded-full blur-[160px] opacity-30 animate-blob1"
        style={{ background: "radial-gradient(circle, #6b21a8 0%, transparent 70%)", top: "-10%", left: "-10%" }}
      />
      <div
        className="absolute w-[600px] h-[600px] rounded-full blur-[140px] opacity-25 animate-blob2"
        style={{ background: "radial-gradient(circle, #0d9488 0%, transparent 70%)", top: "30%", right: "-5%" }}
      />
      <div
        className="absolute w-[700px] h-[700px] rounded-full blur-[150px] opacity-20 animate-blob3"
        style={{ background: "radial-gradient(circle, #2563eb 0%, transparent 70%)", bottom: "-15%", left: "30%" }}
      />
      <div
        className="absolute w-[500px] h-[500px] rounded-full blur-[120px] opacity-15 animate-blob4"
        style={{ background: "radial-gradient(circle, #db2777 0%, transparent 70%)", top: "50%", left: "10%" }}
      />
      {/* Noise */}
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
}

// ─── Input field ────────────────────────────────────────────────────────────
function Field({
  id,
  label,
  type,
  placeholder,
  value,
  onChange,
}: {
  id: string;
  label: string;
  type: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-[11px] font-medium text-[#98989d] tracking-wider uppercase">
        {label}
      </label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete="off"
        className="
          w-full bg-[#1c1c1e] border border-[#3a3a3c] rounded-lg
          px-3.5 py-2.5 text-[14px] text-white placeholder-[#48484a]
          outline-none transition-all ring-0
          focus:border-[#0a84ff] focus:ring-1 focus:ring-[#0a84ff]/40
          hover:border-[#545458]
        "
      />
    </div>
  );
}

// ─── Divider ────────────────────────────────────────────────────────────────
function Divider({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 h-px bg-[#3a3a3c]" />
      <span className="text-[11px] text-[#636366]">{label}</span>
      <div className="flex-1 h-px bg-[#3a3a3c]" />
    </div>
  );
}

// ─── Social button ──────────────────────────────────────────────────────────
function SocialButton({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <button
      type="button"
      className="
        flex items-center justify-center gap-2.5 w-full
        bg-[#1c1c1e] hover:bg-[#2c2c2e] border border-[#3a3a3c] hover:border-[#545458]
        rounded-lg py-2.5 text-[13px] text-[#e5e5ea] font-medium
        transition-all active:scale-[0.98]
      "
    >
      {icon}
      {label}
    </button>
  );
}

// ─── Icon helpers ────────────────────────────────────────────────────────────
const AppleIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
  </svg>
);

const GoogleIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
);

// ─── Login form ──────────────────────────────────────────────────────────────
function LoginForm({ onSwitch }: { onSwitch: () => void }) {
  const uid = useId();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="flex flex-col gap-4"
    >
      <Field id={`${uid}-email`} label="電子郵件" type="email" placeholder="user@example.com" value={email} onChange={setEmail} />
      <Field id={`${uid}-password`} label="密碼" type="password" placeholder="••••••••" value={password} onChange={setPassword} />

      <div className="flex justify-end">
        <button
          type="button"
          className="text-[12px] text-[#0a84ff] hover:text-[#409cff] transition-colors"
        >
          忘記密碼？
        </button>
      </div>

      <button
        type="submit"
        className="
          w-full bg-[#0a84ff] hover:bg-[#0070e0] active:bg-[#005bbf]
          text-white font-semibold text-[14px] rounded-lg py-2.5
          transition-all active:scale-[0.98] shadow-lg shadow-blue-900/30
        "
      >
        登入
      </button>

      <Divider label="或" />

      <div className="flex flex-col gap-2.5">
        <SocialButton icon={<AppleIcon />} label="繼續使用 Apple" />
        <SocialButton icon={<GoogleIcon />} label="繼續使用 Google" />
      </div>

      <p className="text-center text-[12px] text-[#636366]">
        還沒有帳號？{" "}
        <button
          type="button"
          onClick={onSwitch}
          className="text-[#0a84ff] hover:text-[#409cff] transition-colors font-medium"
        >
          立即建立
        </button>
      </p>
    </form>
  );
}

// ─── Sign-up form ────────────────────────────────────────────────────────────
function SignUpForm({ onSwitch }: { onSwitch: () => void }) {
  const uid = useId();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [agreed, setAgreed] = useState(false);

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="flex flex-col gap-4"
    >
      <Field id={`${uid}-name`} label="暱稱" type="text" placeholder="你希望人們怎麼稱呼你？" value={name} onChange={setName} />
      <Field id={`${uid}-email`} label="電子郵件" type="email" placeholder="user@example.com" value={email} onChange={setEmail} />
      <Field id={`${uid}-password`} label="密碼" type="password" placeholder="至少 8 個字元" value={password} onChange={setPassword} />
      <Field id={`${uid}-confirm`} label="確認密碼" type="password" placeholder="再次輸入密碼" value={confirm} onChange={setConfirm} />

      {/* Password strength bar */}
      {password.length > 0 && (
        <div className="space-y-1">
          <div className="flex gap-1">
            {[1, 2, 3, 4].map((i) => {
              const strength = Math.min(4, Math.floor(password.length / 3));
              const filled = i <= strength;
              const color = strength <= 1 ? "bg-red-500" : strength === 2 ? "bg-orange-500" : strength === 3 ? "bg-yellow-500" : "bg-green-500";
              return (
                <div
                  key={i}
                  className={`h-1 flex-1 rounded-full transition-all ${filled ? color : "bg-[#3a3a3c]"}`}
                />
              );
            })}
          </div>
          <p className="text-[10px] text-[#636366]">
            {password.length < 4 ? "太弱了" : password.length < 8 ? "可以再強一點" : password.length < 12 ? "還不錯" : "很安全"}
          </p>
        </div>
      )}

      {/* Terms checkbox */}
      <label className="flex items-start gap-2.5 cursor-pointer select-none">
        <div className="relative flex-shrink-0 mt-0.5">
          <input
            type="checkbox"
            className="sr-only peer"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
          />
          <div
            className={`
              w-4 h-4 rounded flex items-center justify-center border transition-all
              ${agreed
                ? "bg-[#0a84ff] border-[#0a84ff]"
                : "bg-transparent border-[#3a3a3c] hover:border-[#545458]"
              }
            `}
          >
            {agreed && (
              <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </div>
        </div>
        <span className="text-[12px] text-[#636366] leading-relaxed">
          我同意{" "}
          <span className="text-[#0a84ff] hover:text-[#409cff] cursor-pointer transition-colors">服務條款</span>
          {" "}與{" "}
          <span className="text-[#0a84ff] hover:text-[#409cff] cursor-pointer transition-colors">隱私政策</span>
          ，以及可能潛伏在這些故事裡的任何不明事物。
        </span>
      </label>

      <button
        type="submit"
        className="
          w-full bg-[#0a84ff] hover:bg-[#0070e0] active:bg-[#005bbf]
          text-white font-semibold text-[14px] rounded-lg py-2.5
          transition-all active:scale-[0.98] shadow-lg shadow-blue-900/30
          disabled:opacity-40 disabled:cursor-not-allowed
        "
        disabled={!agreed}
      >
        建立帳號
      </button>

      <p className="text-center text-[12px] text-[#636366]">
        已有帳號？{" "}
        <button
          type="button"
          onClick={onSwitch}
          className="text-[#0a84ff] hover:text-[#409cff] transition-colors font-medium"
        >
          登入
        </button>
      </p>
    </form>
  );
}

// ─── Main auth page ──────────────────────────────────────────────────────────
export default function AuthPage() {
  const [tab, setTab] = useState<"login" | "signup">("login");

  return (
    <div className="relative w-full h-screen overflow-hidden flex items-center justify-center select-none">
      <Wallpaper />

      {/* Centered auth window */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-[400px] rounded-2xl overflow-hidden shadow-2xl shadow-black/70
                   border border-[#3a3a3c] bg-[#1e1e1e]/90 backdrop-blur-xl"
      >
        {/* ── Title bar ── */}
        <div className="flex items-center h-11 px-4 bg-[#2a2a2c] border-b border-[#3a3a3c] select-none">
          <div className="flex items-center gap-2">
            <Link href="/">
              <div className="w-3 h-3 rounded-full bg-[#ff5f57] border border-[#e0443e] cursor-pointer hover:brightness-110 transition-all" />
            </Link>
            <div className="w-3 h-3 rounded-full bg-[#febc2e] border border-[#dea123] cursor-default opacity-50" />
            <div className="w-3 h-3 rounded-full bg-[#28c840] border border-[#1aab29] cursor-default opacity-50" />
          </div>
          <div className="flex-1 text-center">
            <span className="text-[13px] text-[#98989d] font-medium">怪談故事集 — 帳號管理</span>
          </div>
          <div className="w-[54px]" />
        </div>

        {/* ── App icon + title ── */}
        <div className="flex flex-col items-center pt-8 pb-5 px-7 border-b border-[#2a2a2c]">
          <div
            className="w-16 h-16 rounded-[18px] flex items-center justify-center mb-3 shadow-lg shadow-black/40"
            style={{
              background: "linear-gradient(135deg, #1a0a3a 0%, #0a2a4a 100%)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <span className="text-3xl">📖</span>
          </div>
          <h1 className="text-white font-bold text-[18px] tracking-tight">怪談故事集</h1>
          <p className="text-[#636366] text-[12px] mt-0.5">進入前，請先確認你是人類。</p>
        </div>

        {/* ── Tab switcher ── */}
        <div className="flex mx-7 mt-6 mb-0 relative">
          <div className="flex w-full bg-[#2a2a2c] rounded-lg p-0.5">
            {(["login", "signup"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={`
                  relative flex-1 text-[13px] font-medium py-1.5 rounded-md z-10 transition-colors
                  ${tab === t ? "text-white" : "text-[#8e8e93] hover:text-[#aeaeb2]"}
                `}
              >
                {tab === t && (
                  <motion.div
                    layoutId="tab-indicator"
                    className="absolute inset-0 bg-[#3a3a3c] rounded-md shadow"
                    transition={{ type: "spring", damping: 20, stiffness: 300 }}
                  />
                )}
                <span className="relative z-10">
                  {t === "login" ? "登入" : "建立帳號"}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* ── Form area ── */}
        <div className="px-7 pt-5 pb-7 overflow-hidden">
          <AnimatePresence mode="wait" initial={false}>
            {tab === "login" ? (
              <motion.div
                key="login"
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 16 }}
                transition={{ duration: 0.2, ease: "easeInOut" }}
              >
                <LoginForm onSwitch={() => setTab("signup")} />
              </motion.div>
            ) : (
              <motion.div
                key="signup"
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.2, ease: "easeInOut" }}
              >
                <SignUpForm onSwitch={() => setTab("login")} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Footnote */}
      <div className="absolute bottom-6 left-0 right-0 text-center text-[10px] text-[#48484a] pointer-events-none z-10">
        © 2026 怪談故事集 · 你的閱讀記錄可能被第三方保存
      </div>
    </div>
  );
}
