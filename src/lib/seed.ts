import { prisma } from "./prisma";
import { ensureAdminUser } from "./auth";
import { SEED_FORMS } from "./seed-forms";
import type { Prisma } from "@/generated/prisma/client";

export async function seedDatabase() {
  await ensureAdminUser();

  for (const form of SEED_FORMS) {
    await prisma.surveyForm.upsert({
      where: { slug: form.slug },
      update: {
        title: form.title,
        description: form.description,
        intro: form.intro,
        targetAudience: form.targetAudience,
        sections: form.sections as unknown as Prisma.InputJsonValue,
        status: "ACTIVE",
      },
      create: {
        title: form.title,
        slug: form.slug,
        description: form.description,
        intro: form.intro,
        targetAudience: form.targetAudience,
        sections: form.sections as unknown as Prisma.InputJsonValue,
        status: "ACTIVE",
      },
    });
  }
}
