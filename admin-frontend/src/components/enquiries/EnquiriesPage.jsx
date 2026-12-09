/**
 * FILE: EnquiriesPage.jsx
 * PATH: admin-frontend/src/components/enquiries/EnquiriesPage.jsx
 * PROJECT: ProJenius Kids
 * PURPOSE: Enquiries page or management screen.
 * EXPORTS/DECLARATIONS: EnquiriesPage
 * IMPORTS: ../common/ResourcePage
 * HOOKS: None detected by static scan.
 * API PATH LITERALS: No literal /api path detected; dynamic endpoint construction may still exist.
 * NOTES: Generated documentation header proposal; verify before inserting. No application logic is changed.
 */
import ResourcePage from "../common/ResourcePage";
export default function EnquiriesPage() {
  return (
    <ResourcePage
      title="Enquiries"
      eyebrow="CUSTOMER RELATIONS / ENQUIRIES"
      description="Review incoming student and parent enquiries and update their status."
      endpoint="/enquiries"
      columns={[
        { key: "parentName", label: "Parent" },
        { key: "childName", label: "Student" },
        { key: "email", label: "Email" },
        { key: "phone", label: "Phone" },
        { key: "course", label: "Course" },
        { key: "status", label: "Status" },
      ]}
      fields={[
        {
          key: "status",
          label: "Status",
          options: [
            { value: "new", label: "New" },
            { value: "contacted", label: "Contacted" },
            { value: "in-progress", label: "In progress" },
            { value: "closed", label: "Closed" },
          ],
        },
      ]}
      allowDelete
    />
  );
}
