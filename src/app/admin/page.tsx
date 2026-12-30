"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  Shield,
  Briefcase,
  FolderGit2,
  Award,
  ShieldCheck,
  Mail,
  Database,
  LogOut,
  Plus,
  Trash2,
  ExternalLink,
  CheckCircle2,
  LayoutDashboard,
  Upload,
  Pencil,
} from "lucide-react";
import { createSupabaseBrowserClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { CERTIFICATES, BADGES, EXPERIENCES } from "@/data/portfolioData";

type TabKey = "overview" | "experience" | "projects" | "certificates" | "badges" | "messages" | "setup";

interface ExperienceRow {
  id: string;
  role: string;
  organization: string;
  period: string;
  employment_type: string;
  highlights: string[];
  is_active: boolean;
}

interface ProjectRow {
  id: string;
  title: string;
  tag: string;
  description: string;
  tech: string[];
}

interface CertRow {
  id: string;
  title: string;
  issuer: string;
  image_url: string;
}

interface MessageRow {
  id: string;
  name: string;
  email: string;
  inquiry_type: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

const DEFAULT_EXPERIENCES: ExperienceRow[] = EXPERIENCES.map((e) => ({
  id: e.id,
  role: e.role,
  organization: e.organization,
  period: e.period,
  employment_type: e.type,
  highlights: e.highlights,
  is_active: e.active,
}));

const DEFAULT_PROJECTS: ProjectRow[] = [
  {
    id: "1",
    title: "Enterprise VAPT Scanner",
    tag: "Cybersecurity Automation",
    description: "Automated vulnerability assessment system for enterprise security testing.",
    tech: ["Python", "Vulnerability Assessment", "Security Automation"],
  },
  {
    id: "2",
    title: "Intelligent Port Scanner",
    tag: "Network Reconnaissance",
    description: "Network scanning tool to identify open ports and active services.",
    tech: ["TCP/IP", "Socket Programming", "Linux"],
  },
  {
    id: "3",
    title: "Desktop Diagnostics",
    tag: "System Telemetry & Security",
    description: "System utility for monitoring device health, performance logs, and security risks.",
    tech: ["OS Internals", "Windows/Linux", "Diagnostics"],
  },
  {
    id: "4",
    title: "GamifyCode",
    tag: "Interactive EdTech Web App",
    description: "Web application for teaching children coding through interactive challenges.",
    tech: ["Full-Stack Web", "Interactive UI", "Gamification"],
  },
];

const DEFAULT_MESSAGES: MessageRow[] = [
  {
    id: "1",
    name: "Sample Security Inquiry",
    email: "client@example.com",
    inquiry_type: "VAPT Audit",
    message: "Messages submitted through your portfolio contact form will appear here once Supabase is connected.",
    is_read: false,
    created_at: "2026-12-30",
  },
];

export default function AdminDashboardPage() {
  const router = useRouter();
  const supabaseReady = isSupabaseConfigured();

  const [activeTab, setActiveTab] = useState<TabKey>("overview");
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const [experiences, setExperiences] = useState<ExperienceRow[]>(DEFAULT_EXPERIENCES);
  const [projects, setProjects] = useState<ProjectRow[]>(DEFAULT_PROJECTS);
  const [certs, setCerts] = useState<CertRow[]>(() =>
    CERTIFICATES.map((c) => ({
      id: String(c.id),
      title: c.title,
      issuer: c.issuer,
      image_url: c.src,
    }))
  );
  const [badges, setBadges] = useState<CertRow[]>(() =>
    BADGES.map((b) => ({
      id: String(b.id),
      title: b.title,
      issuer: b.issuer,
      image_url: b.src,
    }))
  );
  const [messages, setMessages] = useState<MessageRow[]>(DEFAULT_MESSAGES);

  // Quick-add form states
  const [newExp, setNewExp] = useState({ role: "", organization: "", period: "", employment_type: "Full-time", highlightsText: "" });
  const [editingExpId, setEditingExpId] = useState<string | null>(null);
  const [newProj, setNewProj] = useState({ title: "", tag: "", description: "", tech: "" });
  const [newCert, setNewCert] = useState({ title: "", issuer: "", image_url: "" });
  const [newBadge, setNewBadge] = useState({ title: "", issuer: "", image_url: "" });
  const [uploadingCert, setUploadingCert] = useState(false);
  const [uploadingBadge, setUploadingBadge] = useState(false);

  const fileToCompressedDataUrl = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("Failed to read file"));
      reader.onload = () => {
        const img = new window.Image();
        img.onerror = () => resolve(String(reader.result));
        img.onload = () => {
          const maxW = 1000;
          const scale = img.width > maxW ? maxW / img.width : 1;
          const canvas = document.createElement("canvas");
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext("2d");
          if (!ctx) {
            resolve(String(reader.result));
            return;
          }
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL("image/webp", 0.85));
        };
        img.src = String(reader.result);
      };
      reader.readAsDataURL(file);
    });

  const handleImageUpload = async (
    file: File,
    folder: "certificates" | "badges"
  ) => {
    if (folder === "certificates") setUploadingCert(true);
    else setUploadingBadge(true);

    try {
      const supabase = createSupabaseBrowserClient();
      if (supabase) {
        const safeName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
        const path = `${folder}/${safeName}`;
        const { error: uploadErr } = await supabase.storage
          .from("portfolio-assets")
          .upload(path, file, { upsert: true });

        if (!uploadErr) {
          const { data: pub } = supabase.storage
            .from("portfolio-assets")
            .getPublicUrl(path);
          if (pub?.publicUrl) {
            if (folder === "certificates") {
              setNewCert((prev) => ({ ...prev, image_url: pub.publicUrl }));
            } else {
              setNewBadge((prev) => ({ ...prev, image_url: pub.publicUrl }));
            }
            notify("Image uploaded to Supabase Storage.");
            return;
          }
        }
      }

      // Fallback: embed compressed image directly so no URL or bucket setup is required
      const dataUrl = await fileToCompressedDataUrl(file);
      if (folder === "certificates") {
        setNewCert((prev) => ({ ...prev, image_url: dataUrl }));
      } else {
        setNewBadge((prev) => ({ ...prev, image_url: dataUrl }));
      }
      notify("Image ready to save.");
    } finally {
      if (folder === "certificates") setUploadingCert(false);
      else setUploadingBadge(false);
    }
  };

  const notify = (msg: string) => {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(null), 3000);
  };

  const loadSupabaseData = useCallback(async () => {
    const supabase = createSupabaseBrowserClient();
    if (!supabase) return;

    const { data: authData } = await supabase.auth.getUser();
    if (!authData.user) {
      router.push("/admin/login");
      return;
    }
    setUserEmail(authData.user.email ?? "Admin");

    const [expRes, projRes, certRes, badgeRes, msgRes] = await Promise.all([
      supabase.from("experiences").select("*").order("sort_order", { ascending: true }),
      supabase.from("projects").select("*").order("sort_order", { ascending: true }),
      supabase.from("certificates").select("*").order("sort_order", { ascending: true }),
      supabase.from("badges").select("*").order("sort_order", { ascending: true }),
      supabase.from("contact_messages").select("*").order("created_at", { ascending: false }),
    ]);

    if (expRes.data && expRes.data.length > 0) setExperiences(expRes.data as ExperienceRow[]);
    if (projRes.data && projRes.data.length > 0) setProjects(projRes.data as ProjectRow[]);
    if (certRes.data && certRes.data.length > 0) setCerts(certRes.data as CertRow[]);
    if (badgeRes.data && badgeRes.data.length > 0) setBadges(badgeRes.data as CertRow[]);
    if (msgRes.data && msgRes.data.length > 0) setMessages(msgRes.data as MessageRow[]);
  }, [router]);

  useEffect(() => {
    if (!supabaseReady) return;
    const timer = setTimeout(() => {
      void loadSupabaseData();
    }, 0);
    return () => clearTimeout(timer);
  }, [supabaseReady, loadSupabaseData]);

  const handleLogout = async () => {
    const supabase = createSupabaseBrowserClient();
    if (supabase) await supabase.auth.signOut();
    router.push("/admin/login");
  };

  const addExperience = async (e: React.FormEvent) => {
    e.preventDefault();
    const highlights = newExp.highlightsText
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);

    const supabase = createSupabaseBrowserClient();

    if (editingExpId) {
      if (supabase) {
        const { error } = await supabase
          .from("experiences")
          .update({
            role: newExp.role,
            organization: newExp.organization,
            period: newExp.period,
            employment_type: newExp.employment_type,
            highlights,
          })
          .eq("id", editingExpId);
        if (error) {
          notify(`Error: ${error.message}`);
          return;
        }
      }

      setExperiences((prev) =>
        prev.map((x) =>
          x.id === editingExpId
            ? {
                ...x,
                role: newExp.role,
                organization: newExp.organization,
                period: newExp.period,
                employment_type: newExp.employment_type,
                highlights,
              }
            : x
        )
      );
      setEditingExpId(null);
      setNewExp({ role: "", organization: "", period: "", employment_type: "Full-time", highlightsText: "" });
      notify("Experience updated.");
      return;
    }

    const entry: ExperienceRow = {
      id: crypto.randomUUID(),
      role: newExp.role,
      organization: newExp.organization,
      period: newExp.period,
      employment_type: newExp.employment_type,
      highlights,
      is_active: false,
    };

    if (supabase) {
      const { data, error } = await supabase
        .from("experiences")
        .insert({
          role: entry.role,
          organization: entry.organization,
          period: entry.period,
          employment_type: entry.employment_type,
          highlights: entry.highlights,
          is_active: false,
        })
        .select()
        .single();
      if (error) {
        notify(`Error: ${error.message}`);
        return;
      }
      if (data) entry.id = data.id;
    }

    setExperiences((prev) => [entry, ...prev]);
    setNewExp({ role: "", organization: "", period: "", employment_type: "Full-time", highlightsText: "" });
    notify("Experience added.");
  };

  const startEditExperience = (exp: ExperienceRow) => {
    setEditingExpId(exp.id);
    setNewExp({
      role: exp.role,
      organization: exp.organization,
      period: exp.period,
      employment_type: exp.employment_type,
      highlightsText: (exp.highlights || []).join("\n"),
    });
  };

  const deleteExperience = async (id: string) => {
    const supabase = createSupabaseBrowserClient();
    if (supabase) await supabase.from("experiences").delete().eq("id", id);
    setExperiences((prev) => prev.filter((x) => x.id !== id));
    notify("Experience removed.");
  };

  const addProject = async (e: React.FormEvent) => {
    e.preventDefault();
    const techList = newProj.tech.split(",").map((s) => s.trim()).filter(Boolean);
    const entry: ProjectRow = {
      id: crypto.randomUUID(),
      title: newProj.title,
      tag: newProj.tag,
      description: newProj.description,
      tech: techList,
    };

    const supabase = createSupabaseBrowserClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("projects")
        .insert({
          title: entry.title,
          tag: entry.tag,
          description: entry.description,
          tech: entry.tech,
        })
        .select()
        .single();
      if (error) {
        notify(`Error: ${error.message}`);
        return;
      }
      if (data) entry.id = data.id;
    }

    setProjects((prev) => [entry, ...prev]);
    setNewProj({ title: "", tag: "", description: "", tech: "" });
    notify("Project added.");
  };

  const deleteProject = async (id: string) => {
    const supabase = createSupabaseBrowserClient();
    if (supabase) await supabase.from("projects").delete().eq("id", id);
    setProjects((prev) => prev.filter((x) => x.id !== id));
    notify("Project removed.");
  };

  const addCertificate = async (e: React.FormEvent) => {
    e.preventDefault();
    const entry: CertRow = {
      id: crypto.randomUUID(),
      title: newCert.title,
      issuer: newCert.issuer,
      image_url: newCert.image_url || "/certificates/Screenshot%202026-11-26%20235049.png",
    };

    const supabase = createSupabaseBrowserClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("certificates")
        .insert({
          title: entry.title,
          issuer: entry.issuer,
          image_url: entry.image_url,
        })
        .select()
        .single();
      if (error) {
        notify(`Error: ${error.message}`);
        return;
      }
      if (data) entry.id = data.id;
    }

    setCerts((prev) => [entry, ...prev]);
    setNewCert({ title: "", issuer: "", image_url: "" });
    notify("Certificate added.");
  };

  const deleteCertificate = async (id: string) => {
    const supabase = createSupabaseBrowserClient();
    if (supabase) await supabase.from("certificates").delete().eq("id", id);
    setCerts((prev) => prev.filter((x) => x.id !== id));
    notify("Certificate removed.");
  };

  const addBadge = async (e: React.FormEvent) => {
    e.preventDefault();
    const entry: CertRow = {
      id: crypto.randomUUID(),
      title: newBadge.title,
      issuer: newBadge.issuer,
      image_url: newBadge.image_url || "/badges/google-cybersecurity-professional-certificate-v2.png",
    };

    const supabase = createSupabaseBrowserClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("badges")
        .insert({
          title: entry.title,
          issuer: entry.issuer,
          image_url: entry.image_url,
        })
        .select()
        .single();
      if (error) {
        notify(`Error: ${error.message}`);
        return;
      }
      if (data) entry.id = data.id;
    }

    setBadges((prev) => [entry, ...prev]);
    setNewBadge({ title: "", issuer: "", image_url: "" });
    notify("Badge added.");
  };

  const deleteBadge = async (id: string) => {
    const supabase = createSupabaseBrowserClient();
    if (supabase) await supabase.from("badges").delete().eq("id", id);
    setBadges((prev) => prev.filter((x) => x.id !== id));
    notify("Badge removed.");
  };

  const TABS: { key: TabKey; label: string; icon: React.ElementType }[] = [
    { key: "overview", label: "Overview", icon: LayoutDashboard },
    { key: "experience", label: "Experience", icon: Briefcase },
    { key: "projects", label: "Projects", icon: FolderGit2 },
    { key: "certificates", label: "Certificates", icon: Award },
    { key: "badges", label: "Badges", icon: ShieldCheck },
    { key: "messages", label: "Messages", icon: Mail },
    { key: "setup", label: "Supabase Setup", icon: Database },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 sm:px-8 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-emerald-50 border border-emerald-200">
            <Shield className="w-5 h-5 text-emerald-600" />
          </div>
          <div>
            <h1 className="text-base font-bold text-slate-900" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Portfolio Admin Console
            </h1>
            <p className="text-[11px] font-mono text-slate-500">
              {supabaseReady ? `CONNECTED: ${userEmail || "SUPABASE"}` : "LOCAL PREVIEW MODE (ADD SUPABASE ENV TO SYNC)"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:border-emerald-500/40 hover:text-emerald-700 transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            View Live Site
          </Link>
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-900 text-white text-xs font-medium hover:bg-slate-800 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            {supabaseReady ? "Sign Out" : "Login Page"}
          </button>
        </div>
      </header>

      {/* Toast Notification */}
      {statusMsg && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-xl bg-emerald-600 text-white text-sm font-medium shadow-lg">
          <CheckCircle2 className="w-4 h-4" />
          {statusMsg}
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Sidebar */}
        <aside className="lg:col-span-3 space-y-1.5">
          {TABS.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                activeTab === key
                  ? "bg-emerald-600 text-white shadow-sm"
                  : "bg-white border border-slate-200 text-slate-700 hover:border-emerald-500/40"
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </aside>

        {/* Main Content Area */}
        <main className="lg:col-span-9 space-y-6">
          {activeTab === "overview" && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
                {[
                  { label: "Experiences", value: experiences.length, color: "text-emerald-600" },
                  { label: "Projects", value: projects.length, color: "text-cyan-600" },
                  { label: "Certificates", value: certs.length, color: "text-violet-600" },
                  { label: "Badges", value: badges.length, color: "text-cyan-600" },
                  { label: "Messages", value: messages.length, color: "text-emerald-600" },
                ].map((stat, i) => (
                  <div key={i} className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
                    <div className="text-xs font-mono text-slate-500 uppercase">{stat.label}</div>
                    <div className={`text-2xl font-bold mt-1 ${stat.color}`}>{stat.value}</div>
                  </div>
                ))}
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-3">
                <h2 className="text-lg font-bold text-slate-900">Backend Status (Supabase + GitHub + Vercel)</h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {supabaseReady
                    ? "Supabase is connected via NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY. Changes you make here sync directly to your database."
                    : "Supabase environment variables are not configured yet. Right now you are viewing the Admin Panel in Local Preview Mode. Open the 'Supabase Setup' tab on the left to connect your project (leskwotglakcxpvqyuba)."}
                </p>
              </div>
            </div>
          )}

          {activeTab === "experience" && (
            <div className="space-y-6">
              <form onSubmit={addExperience} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <Plus className="w-4 h-4 text-emerald-600" />
                    {editingExpId ? "Edit Experience" : "Add Experience"}
                  </h2>
                  {editingExpId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingExpId(null);
                        setNewExp({ role: "", organization: "", period: "", employment_type: "Full-time", highlightsText: "" });
                      }}
                      className="text-xs font-mono text-slate-500 hover:text-slate-900"
                    >
                      Cancel Edit
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    required
                    placeholder="Role (e.g. NOC Engineer)"
                    value={newExp.role}
                    onChange={(e) => setNewExp({ ...newExp, role: e.target.value })}
                    className="px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-200 text-sm"
                  />
                  <input
                    required
                    placeholder="Organization"
                    value={newExp.organization}
                    onChange={(e) => setNewExp({ ...newExp, organization: e.target.value })}
                    className="px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-200 text-sm"
                  />
                  <input
                    required
                    placeholder="Period (e.g. Nov 2026 – Present)"
                    value={newExp.period}
                    onChange={(e) => setNewExp({ ...newExp, period: e.target.value })}
                    className="px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-200 text-sm"
                  />
                  <input
                    required
                    placeholder="Type (e.g. On-site, Full-time)"
                    value={newExp.employment_type}
                    onChange={(e) => setNewExp({ ...newExp, employment_type: e.target.value })}
                    className="px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-200 text-sm"
                  />
                </div>
                <textarea
                  rows={3}
                  placeholder={"Description / Responsibilities (one bullet point per line)\ne.g.\nMonitor network infrastructure and uptime.\nPerform incident handling and L2/L3 support."}
                  value={newExp.highlightsText}
                  onChange={(e) => setNewExp({ ...newExp, highlightsText: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-200 text-sm"
                />
                <button type="submit" className="px-5 py-2 rounded-lg bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-500">
                  {editingExpId ? "Update Experience" : "Save Experience"}
                </button>
              </form>

              <div className="space-y-3">
                {experiences.map((exp) => (
                  <div key={exp.id} className="bg-white border border-slate-200 rounded-xl p-4 flex items-start justify-between gap-4">
                    <div className="space-y-2 flex-1">
                      <div>
                        <div className="font-semibold text-slate-900 text-sm">{exp.role}</div>
                        <div className="text-xs text-slate-500">{exp.organization} · {exp.period} · {exp.employment_type}</div>
                      </div>
                      {exp.highlights && exp.highlights.length > 0 && (
                        <ul className="space-y-1">
                          {exp.highlights.map((h, idx) => (
                            <li key={idx} className="text-xs text-slate-600 flex items-start gap-1.5">
                              <span className="text-emerald-600 mt-0.5">▸</span>
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        onClick={() => startEditExperience(exp)}
                        title="Edit experience"
                        className="p-2 text-slate-400 hover:text-emerald-600"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => deleteExperience(exp.id)}
                        title="Delete experience"
                        className="p-2 text-slate-400 hover:text-red-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "projects" && (
            <div className="space-y-6">
              <form onSubmit={addProject} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Plus className="w-4 h-4 text-emerald-600" /> Add Project
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    required
                    placeholder="Project Title"
                    value={newProj.title}
                    onChange={(e) => setNewProj({ ...newProj, title: e.target.value })}
                    className="px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-200 text-sm"
                  />
                  <input
                    required
                    placeholder="Category Tag"
                    value={newProj.tag}
                    onChange={(e) => setNewProj({ ...newProj, tag: e.target.value })}
                    className="px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-200 text-sm"
                  />
                </div>
                <textarea
                  required
                  rows={2}
                  placeholder="Project Description"
                  value={newProj.description}
                  onChange={(e) => setNewProj({ ...newProj, description: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-200 text-sm"
                />
                <input
                  placeholder="Tech Stack (comma separated, e.g. Python, Linux)"
                  value={newProj.tech}
                  onChange={(e) => setNewProj({ ...newProj, tech: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-200 text-sm"
                />
                <button type="submit" className="px-5 py-2 rounded-lg bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-500">
                  Save Project
                </button>
              </form>

              <div className="space-y-3">
                {projects.map((p) => (
                  <div key={p.id} className="bg-white border border-slate-200 rounded-xl p-4 flex items-center justify-between gap-4">
                    <div>
                      <div className="font-semibold text-slate-900 text-sm">{p.title} <span className="text-xs font-mono text-emerald-600 ml-2">{p.tag}</span></div>
                      <div className="text-xs text-slate-500 mt-0.5">{p.description}</div>
                    </div>
                    <button onClick={() => deleteProject(p.id)} className="p-2 text-slate-400 hover:text-red-600">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "certificates" && (
            <div className="space-y-6">
              <form onSubmit={addCertificate} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Plus className="w-4 h-4 text-emerald-600" /> Add Certificate
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    required
                    placeholder="Certificate Title"
                    value={newCert.title}
                    onChange={(e) => setNewCert({ ...newCert, title: e.target.value })}
                    className="px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-200 text-sm"
                  />
                  <input
                    required
                    placeholder="Issuer (e.g. Google / Coursera)"
                    value={newCert.issuer}
                    onChange={(e) => setNewCert({ ...newCert, issuer: e.target.value })}
                    className="px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-200 text-sm"
                  />
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <label className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-200 text-sm font-medium text-slate-700 cursor-pointer transition-colors">
                    <Upload className="w-4 h-4 text-emerald-600" />
                    {uploadingCert ? "Processing..." : "Choose Photo from Device"}
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) void handleImageUpload(file, "certificates");
                      }}
                    />
                  </label>
                  <input
                    placeholder="Or paste Image URL (optional)"
                    value={newCert.image_url.startsWith("data:") ? "Uploaded image selected" : newCert.image_url}
                    onChange={(e) => setNewCert({ ...newCert, image_url: e.target.value })}
                    className="flex-1 min-w-[200px] px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-200 text-sm"
                  />
                  {newCert.image_url && (
                    <div className="relative w-16 h-11 rounded-lg overflow-hidden border border-slate-200 bg-slate-100">
                      <Image src={newCert.image_url} alt="Preview" fill sizes="64px" unoptimized className="object-cover" />
                    </div>
                  )}
                </div>
                <button type="submit" disabled={uploadingCert} className="px-5 py-2 rounded-lg bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-500 disabled:opacity-50">
                  Save Certificate
                </button>
              </form>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {certs.map((c) => (
                  <div key={c.id} className="bg-white border border-slate-200 rounded-xl p-3.5 flex items-center gap-3.5">
                    <div className="relative w-20 h-14 rounded-lg overflow-hidden bg-slate-100 border border-slate-200 shrink-0">
                      <Image
                        src={c.image_url}
                        alt={c.title}
                        fill
                        sizes="80px"
                        unoptimized
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="font-semibold text-sm text-slate-900 truncate">{c.title}</div>
                      <div className="text-xs font-mono text-slate-500 mt-0.5 truncate">{c.issuer}</div>
                    </div>
                    <button onClick={() => deleteCertificate(c.id)} className="p-2 text-slate-400 hover:text-red-600 shrink-0">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "badges" && (
            <div className="space-y-6">
              <form onSubmit={addBadge} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Plus className="w-4 h-4 text-emerald-600" /> Add Badge
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    required
                    placeholder="Badge Title"
                    value={newBadge.title}
                    onChange={(e) => setNewBadge({ ...newBadge, title: e.target.value })}
                    className="px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-200 text-sm"
                  />
                  <input
                    required
                    placeholder="Issuer (e.g. Cisco / IBM)"
                    value={newBadge.issuer}
                    onChange={(e) => setNewBadge({ ...newBadge, issuer: e.target.value })}
                    className="px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-200 text-sm"
                  />
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <label className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-200 text-sm font-medium text-slate-700 cursor-pointer transition-colors">
                    <Upload className="w-4 h-4 text-cyan-600" />
                    {uploadingBadge ? "Processing..." : "Choose Photo from Device"}
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) void handleImageUpload(file, "badges");
                      }}
                    />
                  </label>
                  <input
                    placeholder="Or paste Image URL (optional)"
                    value={newBadge.image_url.startsWith("data:") ? "Uploaded image selected" : newBadge.image_url}
                    onChange={(e) => setNewBadge({ ...newBadge, image_url: e.target.value })}
                    className="flex-1 min-w-[200px] px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-200 text-sm"
                  />
                  {newBadge.image_url && (
                    <div className="relative w-14 h-11 rounded-lg overflow-hidden border border-slate-200 bg-slate-100 flex items-center justify-center p-1">
                      <Image src={newBadge.image_url} alt="Preview" width={48} height={36} unoptimized className="max-h-full max-w-full object-contain" />
                    </div>
                  )}
                </div>
                <button type="submit" disabled={uploadingBadge} className="px-5 py-2 rounded-lg bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-500 disabled:opacity-50">
                  Save Badge
                </button>
              </form>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {badges.map((b) => (
                  <div key={b.id} className="bg-white border border-slate-200 rounded-xl p-3.5 flex items-center gap-3.5">
                    <div className="relative w-16 h-14 rounded-lg overflow-hidden bg-slate-100 border border-slate-200 shrink-0 flex items-center justify-center p-1">
                      <Image
                        src={b.image_url}
                        alt={b.title}
                        width={56}
                        height={48}
                        unoptimized
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="font-semibold text-sm text-slate-900 truncate">{b.title}</div>
                      <div className="text-xs font-mono text-slate-500 mt-0.5 truncate">{b.issuer}</div>
                    </div>
                    <button onClick={() => deleteBadge(b.id)} className="p-2 text-slate-400 hover:text-red-600 shrink-0">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "messages" && (
            <div className="space-y-3">
              {messages.map((m) => (
                <div key={m.id} className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <div className="font-semibold text-slate-900 text-sm">
                      {m.name} <span className="text-xs font-mono text-slate-500 ml-2">({m.email})</span>
                    </div>
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                      {m.inquiry_type}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600">{m.message}</p>
                </div>
              ))}
            </div>
          )}

          {activeTab === "setup" && (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
              <h2 className="text-lg font-bold text-slate-900">Connect Your Supabase Backend</h2>
              <ol className="list-decimal list-inside space-y-2 text-sm text-slate-600">
                <li>
                  Open your Supabase SQL Editor and run the schema in <code>supabase/schema.sql</code>.
                </li>
                <li>
                  In Supabase → <strong>Authentication → Users</strong>, create your admin email &amp; password.
                </li>
                <li>
                  Add these environment variables to <code>.env.local</code> (and Vercel Project Settings):
                  <pre className="mt-2 p-3 rounded-xl bg-slate-900 text-emerald-400 text-xs font-mono overflow-x-auto">
{`NEXT_PUBLIC_SUPABASE_URL=https://leskwotglakcxpvqyuba.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here`}
                  </pre>
                </li>
              </ol>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
