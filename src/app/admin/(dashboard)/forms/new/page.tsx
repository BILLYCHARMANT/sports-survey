import { FormEditor } from "@/components/admin/FormEditor";

export default function NewFormPage() {
  return (
    <FormEditor
      initial={{
        title: "",
        slug: "",
        description: "",
        intro: "",
        targetAudience: "",
        status: "DRAFT",
        sections: [
          {
            id: "section-1",
            title: "Section 1",
            questions: [],
          },
        ],
      }}
    />
  );
}
