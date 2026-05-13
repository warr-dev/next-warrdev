import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../app/generated/prisma/client";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.profile.upsert({
    where: { id: 1 },
    create: {
      id: 1,
      name: "Warren Dalawampu",
      role: "Senior Backend Developer / Full-Stack Developer",
      headline:
        "I build scalable backend systems, full-stack web apps, and production-ready platforms.",
      bio: "Software engineer with experience building backend platforms, microservices, payment integrations, casino gaming systems, internal tools, and self-hosted infrastructure.",
      email: "warrdev08@gmail.com",
      github: "https://github.com/warr-dev",
      linkedin: null,
      resume: null,
    },
    update: {
      name: "Warren Dalawampu",
      role: "Senior Backend Developer / Full-Stack Developer",
      headline:
        "I build scalable backend systems, full-stack web apps, and production-ready platforms.",
      bio: "Software engineer with experience building backend platforms, microservices, payment integrations, casino gaming systems, internal tools, and self-hosted infrastructure.",
      email: "warrdev08@gmail.com",
      github: "https://github.com/warr-dev",
      linkedin: null,
      resume: null,
    },
  });

  await prisma.project.deleteMany();
  await prisma.skillGroup.deleteMany();

  await prisma.project.createMany({
    data: [
      {
        title: "Casino Gaming Platform",
        description:
          "Online casino gaming platform with backend systems, third-party payment integrations, and production-ready infrastructure.",
        tech: ["Laravel", "Node.js", "Docker", "MySQL", "MongoDB", "WebSockets"],
        github: null,
        demo: null,
        featured: true,
      },
      {
        title: "Local Casino Terminal System",
        description:
          "LAN-based casino terminal system built with Ubuntu, Electron, C++ hardware drivers, and WebSocket communication.",
        tech: ["C++", "Electron", "Linux", "WebSockets", "Docker"],
        github: null,
        demo: null,
        featured: true,
      },
      {
        title: "Document and HRIS Automation System",
        description:
          "Internal business system for document management, fillable PDFs, HRIS customization, barcode time logging, and kiosk deployment.",
        tech: ["Laravel", "Node.js", "MongoDB", "React", "Linux"],
        github: null,
        demo: null,
        featured: true,
      },
    ],
  });

  await prisma.skillGroup.createMany({
    data: [
      {
        category: "Frontend",
        items: ["React", "Next.js", "JavaScript", "HTML", "CSS", "Tailwind CSS", "Electron"],
      },
      {
        category: "Backend",
        items: ["PHP", "Laravel", "Node.js", "C#", "REST APIs", "Microservices", "WebSockets"],
      },
      {
        category: "Database & Messaging",
        items: ["MySQL", "MongoDB", "Redis", "Memcached", "RabbitMQ", "Protobuf"],
      },
      {
        category: "DevOps & Systems",
        items: [
          "Docker",
          "Linux",
          "Nginx",
          "Apache",
          "GitLab CI/CD",
          "GitHub Actions",
          "Cloudflare",
        ],
      },
    ],
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
    console.log("Database seeded successfully.");
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
