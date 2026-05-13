import { createHash } from "node:crypto";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";

const ADMIN_COOKIE = "portfolio_admin";

function getAdminToken() {
  const password = process.env.ADMIN_PASSWORD;

  if (!password) {
    return "";
  }

  return createHash("sha256")
    .update(`portfolio-admin:${password}`)
    .digest("hex");
}

async function isAdmin() {
  const cookieStore = await cookies();
  return cookieStore.get(ADMIN_COOKIE)?.value === getAdminToken();
}

async function requireAdmin() {
  if (!(await isAdmin())) {
    throw new Error("Unauthorized");
  }
}

function readString(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

function readTechList(formData: FormData) {
  return readString(formData, "tech")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

async function login(formData: FormData) {
  "use server";

  const password = readString(formData, "password");

  if (!process.env.ADMIN_PASSWORD || password !== process.env.ADMIN_PASSWORD) {
    redirect("/admin?error=invalid-password");
  }

  const cookieStore = await cookies();
  cookieStore.set(ADMIN_COOKIE, getAdminToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
  });

  redirect("/admin");
}

async function logout() {
  "use server";

  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_COOKIE);
  redirect("/admin");
}

async function saveProfile(formData: FormData) {
  "use server";

  await requireAdmin();

  await prisma.profile.upsert({
    where: { id: 1 },
    create: {
      id: 1,
      name: readString(formData, "name"),
      role: readString(formData, "role"),
      headline: readString(formData, "headline"),
      bio: readString(formData, "bio"),
      email: readString(formData, "email"),
      github: readString(formData, "github"),
      linkedin: readString(formData, "linkedin") || null,
      resume: readString(formData, "resume") || null,
    },
    update: {
      name: readString(formData, "name"),
      role: readString(formData, "role"),
      headline: readString(formData, "headline"),
      bio: readString(formData, "bio"),
      email: readString(formData, "email"),
      github: readString(formData, "github"),
      linkedin: readString(formData, "linkedin") || null,
      resume: readString(formData, "resume") || null,
    },
  });

  revalidatePath("/");
  revalidatePath("/admin");
}

async function createProject(formData: FormData) {
  "use server";

  await requireAdmin();

  await prisma.project.create({
    data: {
      title: readString(formData, "title"),
      description: readString(formData, "description"),
      tech: readTechList(formData),
      github: readString(formData, "github") || null,
      demo: readString(formData, "demo") || null,
      featured: true,
    },
  });

  revalidatePath("/");
  revalidatePath("/admin");
}

async function deleteProject(formData: FormData) {
  "use server";

  await requireAdmin();

  await prisma.project.delete({
    where: { id: Number(readString(formData, "id")) },
  });

  revalidatePath("/");
  revalidatePath("/admin");
}

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const params = await searchParams;
  const authed = await isAdmin();

  if (!authed) {
    return (
      <main className="min-h-screen bg-zinc-950 px-6 py-20 text-zinc-100">
        <section className="mx-auto max-w-md rounded-lg border border-white/10 bg-white/[0.03] p-6">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-300">
            Portfolio Admin
          </p>
          <h1 className="mt-3 text-3xl font-bold">Sign in</h1>
          <p className="mt-3 text-sm leading-6 text-zinc-300">
            Enter your admin password to update portfolio content.
          </p>

          {params.error === "invalid-password" ? (
            <p className="mt-4 rounded-md border border-red-400/30 bg-red-400/10 px-3 py-2 text-sm text-red-200">
              Invalid password.
            </p>
          ) : null}

          <form action={login} className="mt-6 space-y-4">
            <label className="block">
              <span className="text-sm font-medium text-zinc-200">Password</span>
              <input
                name="password"
                type="password"
                required
                className="mt-2 w-full rounded-md border border-white/10 bg-zinc-900 px-3 py-2 text-white outline-none focus:border-cyan-300"
              />
            </label>

            <button className="w-full rounded-md bg-cyan-400 px-4 py-2 text-sm font-semibold text-zinc-950 hover:bg-cyan-300">
              Sign in
            </button>
          </form>
        </section>
      </main>
    );
  }

  const [profile, projects] = await Promise.all([
    prisma.profile.findUnique({ where: { id: 1 } }),
    prisma.project.findMany({ orderBy: { createdAt: "desc" } }),
  ]);

  return (
    <main className="min-h-screen bg-zinc-950 px-6 py-10 text-zinc-100">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-300">
              Portfolio Admin
            </p>
            <h1 className="mt-3 text-3xl font-bold">Manage content</h1>
          </div>

          <form action={logout}>
            <button className="rounded-md border border-white/15 px-4 py-2 text-sm font-semibold hover:bg-white/10">
              Sign out
            </button>
          </form>
        </div>

        <section className="mt-8 rounded-lg border border-white/10 bg-white/[0.03] p-6">
          <h2 className="text-xl font-semibold">Profile</h2>
          <form action={saveProfile} className="mt-6 grid gap-4 md:grid-cols-2">
            <Input label="Name" name="name" defaultValue={profile?.name} required />
            <Input label="Role" name="role" defaultValue={profile?.role} required />
            <Input
              label="Headline"
              name="headline"
              defaultValue={profile?.headline}
              required
              className="md:col-span-2"
            />
            <Textarea
              label="Bio"
              name="bio"
              defaultValue={profile?.bio}
              required
              className="md:col-span-2"
            />
            <Input label="Email" name="email" defaultValue={profile?.email} required />
            <Input label="GitHub" name="github" defaultValue={profile?.github} required />
            <Input label="LinkedIn" name="linkedin" defaultValue={profile?.linkedin ?? ""} />
            <Input label="Resume" name="resume" defaultValue={profile?.resume ?? ""} />

            <div className="md:col-span-2">
              <button className="rounded-md bg-cyan-400 px-4 py-2 text-sm font-semibold text-zinc-950 hover:bg-cyan-300">
                Save profile
              </button>
            </div>
          </form>
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-[1fr_1.4fr]">
          <div className="rounded-lg border border-white/10 bg-white/[0.03] p-6">
            <h2 className="text-xl font-semibold">Add project</h2>
            <form action={createProject} className="mt-6 space-y-4">
              <Input label="Title" name="title" required />
              <Textarea label="Description" name="description" required />
              <Input label="Tech stack" name="tech" placeholder="Laravel, Node.js, Docker" required />
              <Input label="GitHub" name="github" />
              <Input label="Demo" name="demo" />

              <button className="rounded-md bg-cyan-400 px-4 py-2 text-sm font-semibold text-zinc-950 hover:bg-cyan-300">
                Add project
              </button>
            </form>
          </div>

          <div className="rounded-lg border border-white/10 bg-white/[0.03] p-6">
            <h2 className="text-xl font-semibold">Projects</h2>
            <div className="mt-6 space-y-4">
              {projects.length === 0 ? (
                <p className="text-sm text-zinc-400">No projects yet.</p>
              ) : (
                projects.map((project) => (
                  <article key={project.id} className="rounded-md border border-white/10 p-4">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <h3 className="font-semibold">{project.title}</h3>
                        <p className="mt-2 text-sm leading-6 text-zinc-300">
                          {project.description}
                        </p>
                        <p className="mt-3 text-xs text-cyan-300">
                          {project.tech.join(", ")}
                        </p>
                      </div>

                      <form action={deleteProject}>
                        <input type="hidden" name="id" value={project.id} />
                        <button className="rounded-md border border-red-400/30 px-3 py-1.5 text-sm font-medium text-red-200 hover:bg-red-400/10">
                          Delete
                        </button>
                      </form>
                    </div>
                  </article>
                ))
              )}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

function Input({
  label,
  className = "",
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="text-sm font-medium text-zinc-200">{label}</span>
      <input
        {...props}
        className="mt-2 w-full rounded-md border border-white/10 bg-zinc-900 px-3 py-2 text-white outline-none focus:border-cyan-300"
      />
    </label>
  );
}

function Textarea({
  label,
  className = "",
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="text-sm font-medium text-zinc-200">{label}</span>
      <textarea
        {...props}
        rows={4}
        className="mt-2 w-full rounded-md border border-white/10 bg-zinc-900 px-3 py-2 text-white outline-none focus:border-cyan-300"
      />
    </label>
  );
}
