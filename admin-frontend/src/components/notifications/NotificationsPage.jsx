/**
 * FILE: NotificationsPage.jsx
 * PATH: admin-frontend/src/components/notifications/NotificationsPage.jsx
 * PROJECT: ProJenius Kids
 * PURPOSE: Notifications page or management screen.
 * EXPORTS/DECLARATIONS: NotificationsPage
 * IMPORTS: ../common/ResourcePage
 * HOOKS: None detected by static scan.
 * API PATH LITERALS: No literal /api path detected; dynamic endpoint construction may still exist.
 * NOTES: Generated documentation header proposal; verify before inserting. No application logic is changed.
 */
import ResourcePage from "../common/ResourcePage";
export default function NotificationsPage() {
  return (
    <ResourcePage
      title="Notifications"
      eyebrow="SYSTEM / NOTIFICATIONS"
      description="Review system and website notifications."
      endpoint="/notifications"
      columns={[
        { key: "title", label: "Title" },
        { key: "type", label: "Type" },
        { key: "message", label: "Message" },
        { key: "source", label: "Source" },
        {
          key: "read",
          label: "Read",
          render: (r) => (r.read ? "Read" : "Unread"),
        },
      ]}
      fields={[
        {
          key: "read",
          label: "Read status",
          options: [
            { value: "true", label: "Read" },
            { value: "false", label: "Unread" },
          ],
        },
      ]}
      allowDelete
    />
  );
}
