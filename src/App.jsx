import { useEffect, useRef, useState } from "react";
import LandingPage from "./LandingPage";
import { syncProfile } from "./lib/api";
import { supabase } from "./lib/supabase";

const signInPanelImage = "https://www.figma.com/api/mcp/asset/87ce809a-81a1-4340-8390-42573c623938";
const signInLogoMark = "https://www.figma.com/api/mcp/asset/35bd3485-e32a-4a84-aa4b-c61ce9452560";
const signInLogoType = "https://www.figma.com/api/mcp/asset/c9e218f7-0b73-4d42-92e2-5b5d298fcc39";
const signUpPanelImage = "https://www.figma.com/api/mcp/asset/f758f5e4-76e8-4395-9d3f-5034ffcbf3eb";
const signUpLogoMark = "https://www.figma.com/api/mcp/asset/1bf4e743-1827-42fa-8891-640a7bc94ae3";
const signUpLogoType = "https://www.figma.com/api/mcp/asset/241af799-5b4a-49a3-a277-e4e24f23b53c";
const signUpFooterMailIcon = "https://www.figma.com/api/mcp/asset/e4e2dec5-2b29-4c3f-b50b-d368c23db996";

const googleSegments = [
  "https://www.figma.com/api/mcp/asset/73b372ff-21a9-4bd3-a4e4-d6269cf949da",
  "https://www.figma.com/api/mcp/asset/efac301f-bf1a-4a3b-9b85-4de02daf04fe",
  "https://www.figma.com/api/mcp/asset/65bae530-ff51-421d-8590-9d8218061108",
  "https://www.figma.com/api/mcp/asset/1565a121-c25e-4794-afb0-c9a14e011a9d",
];

const sidebarLogoMark = "https://www.figma.com/api/mcp/asset/6d2b4e35-1bf7-419f-906f-948863495348";
const sidebarLogoType = "https://www.figma.com/api/mcp/asset/95998f3c-1899-4b0b-a6c8-2128585c75c6";
const dashboardAvatar = "https://www.figma.com/api/mcp/asset/039ed47f-bbd1-4363-89b4-e744d0d877ee";
const addIcon = "https://www.figma.com/api/mcp/asset/fa1ae25e-af32-48e9-998b-9f9bdcdec310";
const packagesArrow = "https://www.figma.com/api/mcp/asset/3880a725-a809-4ae8-8d95-a96707c4ad64";
const postArrow = "https://www.figma.com/api/mcp/asset/057b338e-f54d-484a-a2ae-02125c1ee828";
const mobileLogoMark = "https://www.figma.com/api/mcp/asset/3d463e20-9013-4ad0-ba91-3f3a1ea95ba5";
const mobileLogoType = "https://www.figma.com/api/mcp/asset/e2e0458d-6c41-493e-a30d-d497a85b2d6d";
const mobileMenuIcon = "https://www.figma.com/api/mcp/asset/71af04d0-efad-442f-9b2b-1bea28756478";

const navItems = [
  { label: "Home", icon: "https://www.figma.com/api/mcp/asset/c4b27925-bd3a-495d-8570-b123f95babed", active: true },
  { label: "Book", icon: "https://www.figma.com/api/mcp/asset/58960e79-9262-4cf5-b19c-66e77ad09cd5" },
  { label: "My health", icon: "https://www.figma.com/api/mcp/asset/5691f83d-be03-45f4-8339-689c33336905" },
  { label: "Appointments", icon: "https://www.figma.com/api/mcp/asset/381e3ae4-de15-483f-af2a-fa1047f4a844" },
  { label: "Cart", icon: "https://www.figma.com/api/mcp/asset/449e736f-53d0-4682-b509-38f86e98451c", badge: "10" },
  { label: "Settings", icon: "https://www.figma.com/api/mcp/asset/95f24eae-7b26-4883-9373-805402520100" },
];

const metricCards = [
  {
    title: "Height",
    value: "120",
    unit: "cm",
    delta: "10%",
    trend: "up",
    icon: "https://www.figma.com/api/mcp/asset/162012b2-ec95-4904-a15f-65a44c013d3c",
    trendIcon: "https://www.figma.com/api/mcp/asset/8af312d1-e1af-4eea-bf2d-4596f1dab0f1",
    feature: "https://www.figma.com/api/mcp/asset/47d7a22d-fad0-4f43-b2aa-8c5524ca1ed7",
    accent: "#db2434",
  },
  {
    title: "Weight",
    value: "70",
    unit: "kg",
    delta: "10%",
    trend: "up",
    icon: "https://www.figma.com/api/mcp/asset/4997b36c-b3b6-4618-a1c1-67498f184ce3",
    trendIcon: "https://www.figma.com/api/mcp/asset/8af312d1-e1af-4eea-bf2d-4596f1dab0f1",
    feature: "https://www.figma.com/api/mcp/asset/9c225209-b10c-41eb-b7bb-94c2a06a2539",
    accent: "#0051ca",
  },
  {
    title: "Body fat%",
    value: "10",
    unit: "%",
    delta: "10%",
    trend: "down",
    icon: "https://www.figma.com/api/mcp/asset/7db0dda4-926f-44a9-9ec4-1dd743356c06",
    trendIcon: "https://www.figma.com/api/mcp/asset/42c96b49-fe3c-490d-bc23-f447f3ccab21",
    feature: "https://www.figma.com/api/mcp/asset/fbe5e623-fdc5-4148-bb7e-20af996ebc37",
    accent: "#dc6803",
  },
  {
    title: "Body water",
    value: "10",
    unit: "%",
    delta: "10%",
    trend: "down",
    icon: "https://www.figma.com/api/mcp/asset/adbe0dce-db23-4cc2-81c2-bb21fb949e91",
    trendIcon: "https://www.figma.com/api/mcp/asset/42c96b49-fe3c-490d-bc23-f447f3ccab21",
    feature: "https://www.figma.com/api/mcp/asset/9c225209-b10c-41eb-b7bb-94c2a06a2539",
    accent: "#0051ca",
  },
  {
    title: "Muscle mass",
    value: "24.9",
    unit: "kg",
    delta: "10%",
    trend: "up",
    icon: "https://www.figma.com/api/mcp/asset/8fa687db-fdf3-4847-8dd3-cc51469285c7",
    trendIcon: "https://www.figma.com/api/mcp/asset/8af312d1-e1af-4eea-bf2d-4596f1dab0f1",
    feature: "https://www.figma.com/api/mcp/asset/bc9b371c-9a7e-400e-9b23-edb1bdaeaf77",
    accent: "#0051ca",
  },
  {
    title: "Blood pressure",
    value: "90",
    unit: "mmhg",
    delta: "10%",
    trend: "up",
    icon: "https://www.figma.com/api/mcp/asset/0302ac91-24eb-4782-b532-ebd714f60ee3",
    trendIcon: "https://www.figma.com/api/mcp/asset/8af312d1-e1af-4eea-bf2d-4596f1dab0f1",
    feature: "https://www.figma.com/api/mcp/asset/fbe5e623-fdc5-4148-bb7e-20af996ebc37",
    accent: "#dc6803",
  },
  {
    title: "Bone mass",
    value: "20",
    unit: "kg",
    delta: "10%",
    trend: "down",
    icon: "https://www.figma.com/api/mcp/asset/7db0dda4-926f-44a9-9ec4-1dd743356c06",
    trendIcon: "https://www.figma.com/api/mcp/asset/42c96b49-fe3c-490d-bc23-f447f3ccab21",
    feature: "https://www.figma.com/api/mcp/asset/bc9b371c-9a7e-400e-9b23-edb1bdaeaf77",
    accent: "#0051ca",
  },
  {
    title: "Heart rate",
    value: "70",
    unit: "beats",
    delta: "10%",
    trend: "down",
    icon: "https://www.figma.com/api/mcp/asset/bc93642a-06d4-4dfc-833b-a3b847a8a3aa",
    trendIcon: "https://www.figma.com/api/mcp/asset/42c96b49-fe3c-490d-bc23-f447f3ccab21",
    feature: "https://www.figma.com/api/mcp/asset/47d7a22d-fad0-4f43-b2aa-8c5524ca1ed7",
    accent: "#17b26a",
  },
];

const packageCards = [
  {
    title: "Sexual Health",
    description: "Take control of your sexual health with comprehensive testing that provides a holistic picture of your well-being",
    image: "https://www.figma.com/api/mcp/asset/9876e131-ee67-47db-b0ed-537d0b9154b6",
  },
  {
    title: "Women's Health",
    description: "Empower your health journey. Our Women's Health package provides holistic insights tailored to your specific needs.",
    image: "https://www.figma.com/api/mcp/asset/9c690e4b-08e6-45c9-afe5-c31ba1ab0ad8",
  },
  {
    title: "Men's Health",
    description: "Strength in knowledge. Our Men's Health package gives you a detailed, holistic view of your health and how to maintain it",
    image: "https://www.figma.com/api/mcp/asset/345ce3cf-1340-45d7-ac99-fef56a3c9e00",
  },
  {
    title: "General Health",
    description: "Your full health picture, at a glance. Our General Health package provides a holistic overview of your well-being and potential risks.",
    image: "https://www.figma.com/api/mcp/asset/d8b90a2d-9562-4795-95d4-29b46384d953",
  },
];

const posts = [
  {
    image: "https://www.figma.com/api/mcp/asset/6e637d63-75fb-41b8-a323-098320b950b2",
    category: "Design",
    title: "UX review presentations",
    excerpt: "How do you create compelling presentations that wow your colleagues and impress your managers?",
  },
  {
    image: "https://www.figma.com/api/mcp/asset/5caf282b-6669-431e-88c2-f0f09435c02b",
    category: "Design",
    title: "Migrating to Linear 101",
    excerpt: "Linear helps streamline software projects, sprints, tasks, and bug tracking. Here’s how to get...",
  },
  {
    image: "https://www.figma.com/api/mcp/asset/5caf282b-6669-431e-88c2-f0f09435c02b",
    category: "Design",
    title: "Migrating to Linear 101",
    excerpt: "Linear helps streamline software projects, sprints, tasks, and bug tracking. Here’s how to get...",
  },
];

function navigateTo(path) {
  if (window.location.pathname === path) {
    return;
  }

  window.history.pushState({}, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));
}

function getUserDisplayName(user) {
  return user?.user_metadata?.full_name ?? user?.user_metadata?.name ?? null;
}

function getUserProvider(user) {
  return user?.app_metadata?.provider ?? "email";
}

async function syncAuthenticatedProfile(session) {
  if (!session?.access_token || !session.user) {
    return null;
  }

  return syncProfile(session.access_token, {
    email: session.user.email ?? "",
    displayName: getUserDisplayName(session.user),
    provider: getUserProvider(session.user),
  });
}

function buildOAuthRedirectUrl() {
  return `${window.location.origin}/dashboard`;
}

function getSessionToken(session) {
  return session?.access_token ?? "";
}

function MobileDashboardHeader() {
  return (
    <header className="dashboard-mobile-topbar">
      <div className="dashboard-mobile-brand">
        <span className="dashboard-mobile-mark">
          <img src={mobileLogoMark} alt="" />
        </span>
        <img className="dashboard-mobile-type" src={mobileLogoType} alt="Novocare" />
      </div>
      <button className="dashboard-mobile-menu" type="button" aria-label="Open menu">
        <img src={mobileMenuIcon} alt="" />
      </button>
    </header>
  );
}

function App() {
  const [path, setPath] = useState(window.location.pathname.toLowerCase());
  const [session, setSession] = useState(undefined);
  const [profileSyncState, setProfileSyncState] = useState({
    token: "",
    status: "idle",
    error: "",
  });
  const sessionToken = getSessionToken(session);
  const syncedTokenRef = useRef("");

  useEffect(() => {
    const handlePopState = () => {
      setPath(window.location.pathname.toLowerCase());
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    if (!supabase) {
      setSession(null);
      return undefined;
    }

    let isMounted = true;

    supabase.auth.getSession().then(({ data }) => {
      if (isMounted) {
        setSession(data.session ?? null);
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, nextSession) => {
      setSession(nextSession ?? null);
      if (event === "SIGNED_IN") {
        navigateTo("/dashboard");
      }
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!sessionToken) {
      syncedTokenRef.current = "";
      setProfileSyncState({ token: "", status: "idle", error: "" });
      return;
    }

    if (syncedTokenRef.current === sessionToken) {
      setProfileSyncState({
        token: sessionToken,
        status: "success",
        error: "",
      });
      return;
    }

    let cancelled = false;

    setProfileSyncState({
      token: sessionToken,
      status: "syncing",
      error: "",
    });

    syncAuthenticatedProfile(session)
      .then(() => {
        if (!cancelled) {
          syncedTokenRef.current = sessionToken;
          setProfileSyncState({
            token: sessionToken,
            status: "success",
            error: "",
          });
        }
      })
      .catch((error) => {
        if (!cancelled) {
          setProfileSyncState({
            token: sessionToken,
            status: "error",
            error: error.message || "We couldn't finish syncing your account.",
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [session, sessionToken]);

  useEffect(() => {
    if (path === "/signin" || path === "/signup") {
      setProfileSyncState((current) =>
        current.status === "error"
          ? { token: current.token, status: "idle", error: "" }
          : current,
      );
    }
  }, [path]);

  useEffect(() => {
    if (session === undefined) {
      return;
    }

    if (path === "/dashboard" && !session) {
      navigateTo("/signin");
      return;
    }

    if ((path === "/signin" || path === "/signup") && session && profileSyncState.status === "success") {
      navigateTo("/dashboard");
    }
  }, [path, profileSyncState.status, session]);

  if (session === undefined || ((path === "/signin" || path === "/signup") && session && profileSyncState.status === "syncing")) {
    return (
      <div className="auth-page auth-status-shell">
        <div className="auth-status-card">
          <h1>Loading your account</h1>
          <p>We&apos;re connecting your secure Supabase session and syncing your profile.</p>
        </div>
      </div>
    );
  }

  if (path === "/dashboard") {
    if (!session) {
      return null;
    }

    return (
      <DashboardPage
        session={session}
        syncState={profileSyncState}
      />
    );
  }

  if (path === "/signin") {
    return <SignInPage syncError={profileSyncState.error} />;
  }

  if (path === "/signup") {
    return <SignUpPage syncError={profileSyncState.error} />;
  }

  return <LandingPage />;
}

function AuthHero({ image }) {
  return (
    <aside className="auth-right">
      <img className="auth-hero-image" src={image} alt="" />
      <div className="auth-hero-overlay" />
      <div className="auth-hero-grid" />
      <div className="auth-hero-bottom" />
      <div className="auth-hero-copy">
        <h2>Take control of your health journey.</h2>
        <p>
          Instantly book appointments, access your test results securely, and track your health
          progress-all in one place. Your account is free forever. Get started in less than 2 minutes.
        </p>
      </div>
    </aside>
  );
}

function AuthLogo({ mark, type }) {
  return (
    <header className="auth-brand">
      <span className="auth-mark-box">
        <img src={mark} alt="" />
      </span>
      <img className="auth-type-image" src={type} alt="Novocare" />
    </header>
  );
}

function SignInPage({ syncError }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState(syncError || "");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setErrorMessage(syncError || "");
  }, [syncError]);

  async function handleSubmit(event) {
    event.preventDefault();

    if (!supabase) {
      setErrorMessage("Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to enable sign in.");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage("");

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setErrorMessage(error.message);
      setIsSubmitting(false);
      return;
    }

    try {
      await syncAuthenticatedProfile(data.session);
      navigateTo("/dashboard");
    } catch (syncErrorMessage) {
      await supabase.auth.signOut();
      setErrorMessage(syncErrorMessage.message || "We couldn't finish syncing your account.");
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleGoogleSignIn() {
    if (!supabase) {
      setErrorMessage("Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to enable Google sign in.");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage("");

    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: buildOAuthRedirectUrl(),
      },
    });

    if (error) {
      setErrorMessage(error.message);
      setIsSubmitting(false);
    }
  }

  return (
    <div className="auth-page">
      <section className="auth-shell">
        <div className="auth-left">
          <AuthLogo mark={signInLogoMark} type={signInLogoType} />

          <main className="auth-content">
            <div className="auth-heading">
              <h1>Welcome back</h1>
              <p>Welcome back! Please enter your details.</p>
            </div>

            <form className="auth-form" onSubmit={handleSubmit}>
              <label className="auth-field">
                <span>Email</span>
                <div className="auth-input">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    autoComplete="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                  />
                </div>
              </label>

              <label className="auth-field">
                <span>Password</span>
                <div className="auth-input">
                  <input
                    type="password"
                    placeholder="••••••••"
                    autoComplete="current-password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                  />
                </div>
              </label>

              <div className="auth-row">
                <label className="remember-wrap">
                  <input type="checkbox" />
                  <span>Remember for 30 days</span>
                </label>
                <a className="auth-link" href="/signin">
                  Forgot password
                </a>
              </div>

              {errorMessage ? <p className="auth-feedback auth-feedback-error">{errorMessage}</p> : null}

              <button className="auth-primary-cta" type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Signing in..." : "Sign in"}
              </button>

              <button className="auth-social-cta" type="button" disabled={isSubmitting} onClick={handleGoogleSignIn}>
                <span className="google-icon" aria-hidden="true">
                  {googleSegments.map((src, index) => (
                    <img key={src} className={`google-segment google-segment-${index + 1}`} src={src} alt="" />
                  ))}
                </span>
                Sign in with Google
              </button>
            </form>

            <p className="auth-login">
              Don&apos;t have an account? <a href="/signup">Sign up</a>
            </p>
          </main>

          <footer className="auth-footer">
            <span>©Novocare 2025</span>
          </footer>
        </div>

        <AuthHero image={signInPanelImage} />
      </section>
    </div>
  );
}

function SignUpPage({ syncError }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState(syncError || "");
  const [successMessage, setSuccessMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setErrorMessage(syncError || "");
  }, [syncError]);

  async function handleSubmit(event) {
    event.preventDefault();

    if (!supabase) {
      setErrorMessage("Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to enable sign up.");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage("");
    setSuccessMessage("");

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: buildOAuthRedirectUrl(),
      },
    });

    if (error) {
      setErrorMessage(error.message);
      setIsSubmitting(false);
      return;
    }

    if (data.session) {
      try {
        await syncAuthenticatedProfile(data.session);
        navigateTo("/dashboard");
      } catch (syncErrorMessage) {
        await supabase.auth.signOut();
        setErrorMessage(syncErrorMessage.message || "We couldn't finish syncing your account.");
      } finally {
        setIsSubmitting(false);
      }

      return;
    }

    setSuccessMessage("Check your email to confirm your account before signing in.");
    setIsSubmitting(false);
  }

  async function handleGoogleSignUp() {
    if (!supabase) {
      setErrorMessage("Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to enable Google sign up.");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage("");
    setSuccessMessage("");

    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: buildOAuthRedirectUrl(),
      },
    });

    if (error) {
      setErrorMessage(error.message);
      setIsSubmitting(false);
    }
  }

  return (
    <div className="auth-page">
      <section className="auth-shell">
        <div className="auth-left auth-left-signup">
          <AuthLogo mark={signUpLogoMark} type={signUpLogoType} />

          <main className="auth-content auth-content-signup">
            <div className="auth-heading auth-heading-signup">
              <h1>Your Health, Simplified.</h1>
              <p>Sign up to manage your medical tests and results with ease.</p>
            </div>

            <form className="auth-form" onSubmit={handleSubmit}>
              <label className="auth-field">
                <span>Email</span>
                <div className="auth-input">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    autoComplete="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                  />
                </div>
              </label>

              <label className="auth-field">
                <span>Password</span>
                <div className="auth-input">
                  <input
                    type="password"
                    placeholder="Create a password"
                    autoComplete="new-password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                  />
                </div>
                <small className="auth-helper">Must be at least 8 characters.</small>
              </label>

              {errorMessage ? <p className="auth-feedback auth-feedback-error">{errorMessage}</p> : null}
              {successMessage ? <p className="auth-feedback auth-feedback-success">{successMessage}</p> : null}

              <button className="auth-primary-cta" type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Creating account..." : "Get started"}
              </button>

              <button className="auth-social-cta" type="button" disabled={isSubmitting} onClick={handleGoogleSignUp}>
                <span className="google-icon" aria-hidden="true">
                  {googleSegments.map((src, index) => (
                    <img key={src} className={`google-segment google-segment-${index + 1}`} src={src} alt="" />
                  ))}
                </span>
                Sign up with Google
              </button>
            </form>

            <p className="auth-login">
              Already have an account? <a href="/signin">Log in</a>
            </p>
          </main>

          <footer className="auth-footer auth-footer-signup">
            <span>©Novocare 2025</span>
            <a className="auth-footer-mail" href="mailto:help@novocaremed.com">
              <img src={signUpFooterMailIcon} alt="" />
              help@novocaremed.com
            </a>
          </footer>
        </div>

        <AuthHero image={signUpPanelImage} />
      </section>
    </div>
  );
}

function DashboardPage({ session, syncState }) {
  const metricRows = [metricCards.slice(0, 4), metricCards.slice(4)];
  const userName = getUserDisplayName(session?.user) || "Olivia Rhye";
  const userEmail = session?.user?.email || "emmanuel@gmail.com";

  return (
    <div className="dashboard-page">
      <MobileDashboardHeader />
      <aside className="dashboard-sidebar">
        <div className="sidebar-top">
          <div className="sidebar-brand">
            <span className="sidebar-logo-box">
              <img src={sidebarLogoMark} alt="" />
            </span>
            <img className="sidebar-logo-type" src={sidebarLogoType} alt="Novocare" />
          </div>

          <nav className="sidebar-nav">
            {navItems.slice(0, 4).map((item) => (
              <a
                key={item.label}
                className={`sidebar-link${item.active ? " active" : ""}`}
                href={item.label === "Home" ? "/dashboard" : "#"}
              >
                <span className="sidebar-link-copy">
                  <img src={item.icon} alt="" />
                  {item.label}
                </span>
              </a>
            ))}
          </nav>
        </div>

        <div className="sidebar-bottom">
          <nav className="sidebar-nav sidebar-nav-secondary">
            {navItems.slice(4).map((item) => (
              <a key={item.label} className="sidebar-link" href="#">
                <span className="sidebar-link-copy">
                  <img src={item.icon} alt="" />
                  {item.label}
                </span>
                {item.badge ? <span className="sidebar-badge">{item.badge}</span> : null}
              </a>
            ))}
          </nav>

          <div className="sidebar-account-wrap">
            <div className="sidebar-account">
              <img className="sidebar-avatar" src={dashboardAvatar} alt={userName} />
              <div className="sidebar-user-copy">
                <strong>{userName}</strong>
                <p>{userEmail}</p>
                <span className="sidebar-status-dot" aria-hidden="true" />
              </div>
              <img
                className="sidebar-logout-icon"
                src="https://www.figma.com/api/mcp/asset/636c41f1-c77a-47a8-b635-e284704c39f7"
                alt=""
              />
            </div>
          </div>
        </div>
      </aside>

      <main className="dashboard-main">
        {syncState?.status === "error" ? (
          <div className="dashboard-sync-banner dashboard-sync-banner-error">
            <strong>Profile sync issue</strong>
            <span>{syncState.error}</span>
          </div>
        ) : null}

        {syncState?.status === "syncing" ? (
          <div className="dashboard-sync-banner">
            <strong>Finishing setup</strong>
            <span>We&apos;re syncing your profile in the background.</span>
          </div>
        ) : null}

        <section className="dashboard-header">
          <div>
            <h1>Welcome back, {userName.split(" ")[0]}</h1>
            <p>Every day is a new step toward a healthier you.</p>
          </div>

          <div className="dashboard-actions">
            <button className="dashboard-button dashboard-button-light" type="button">
              Add body analysis
            </button>
            <button className="dashboard-button dashboard-button-dark" type="button">
              <img src={addIcon} alt="" />
              Book appointment
            </button>
          </div>
        </section>

        <section className="metrics-grid metrics-grid-desktop">
          {metricCards.map((card) => (
            <article key={card.title} className="metric-card">
              <div className="metric-card-icon">
                <span className="metric-icon-bg">
                  <img src={card.feature} alt="" />
                </span>
                <span className="metric-icon-wrap" style={{ backgroundColor: card.accent }}>
                  <img src={card.icon} alt="" />
                </span>
              </div>
              <div className="metric-card-copy">
                <p>{card.title}</p>
                <div className="metric-value-row">
                  <strong>{card.value}</strong>
                  <span>{card.unit}</span>
                </div>
              </div>
              <span className={`metric-trend ${card.trend}`}>
                <span className="metric-trend-shell">
                  <img src={card.trendIcon} alt="" />
                  {card.delta}
                </span>
              </span>
            </article>
          ))}
        </section>

        <section className="metrics-mobile-stack">
          {metricRows.map((row, rowIndex) => (
            <div key={`metric-row-${rowIndex}`} className="metrics-mobile-row">
              {row.map((card) => (
                <article key={`${rowIndex}-${card.title}`} className="metric-card">
                  <div className="metric-card-icon">
                    <span className="metric-icon-bg">
                      <img src={card.feature} alt="" />
                    </span>
                    <span className="metric-icon-wrap" style={{ backgroundColor: card.accent }}>
                      <img src={card.icon} alt="" />
                    </span>
                  </div>
                  <div className="metric-card-copy">
                    <p>{card.title}</p>
                    <div className="metric-value-row">
                      <strong>{card.value}</strong>
                      <span>{card.unit}</span>
                    </div>
                  </div>
                  <span className={`metric-trend ${card.trend}`}>
                    <span className="metric-trend-shell">
                      <img src={card.trendIcon} alt="" />
                      {card.delta}
                    </span>
                  </span>
                </article>
              ))}
            </div>
          ))}
        </section>

        <section className="dashboard-section">
          <div className="section-row">
            <h2>Explore test packages</h2>
            <a className="view-all" href="#">
              View all
              <img src={packagesArrow} alt="" />
            </a>
          </div>

          <div className="package-grid">
            {packageCards.map((card) => (
              <article key={card.title} className="package-card">
                <img className="package-image" src={card.image} alt="" />
                <div className="package-image-gradient" />
                <div className="package-overlay">
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="dashboard-section">
          <div className="section-row">
            <h2>Health news</h2>
          </div>

          <div className="news-grid">
            {posts.map((post, index) => (
              <article key={`${post.title}-${index}`} className="news-card">
                <div className="news-media">
                  <img className="news-image" src={post.image} alt="" />
                  <div className="news-media-gradient" />
                  <div className="news-media-attribution">
                    <div className="news-media-author">
                      <span>Olivia Rhye</span>
                      <span>20 Jan 2025</span>
                    </div>
                    <span className="news-media-category">{post.category}</span>
                  </div>
                </div>
                <div className="news-content">
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  <a className="news-read-link" href="#">
                    Read post
                    <img src={postArrow} alt="" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
