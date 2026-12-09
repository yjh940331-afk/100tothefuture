import type { Metadata } from "next";
import { isAdminAuthed, adminPassword } from "@/lib/admin-auth";
import { getAdminAlimtalkStatus } from "@/lib/notifications";
import {
  adminListLessonRequests,
  adminListBookings,
  adminListReviews,
  adminListInstructors,
  adminListInstructorApplications,
  isDbConfigured,
} from "@/lib/data";
import { AdminLogin } from "@/components/admin/AdminLogin";
import { AdminDashboard } from "@/components/admin/AdminDashboard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "관리자",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const authed = await isAdminAuthed();

  if (!authed) {
    return <AdminLogin configured={Boolean(adminPassword())} />;
  }

  const [lessonRequests, bookings, reviews, applications, instructors] =
    await Promise.all([
      adminListLessonRequests(),
      adminListBookings(),
      adminListReviews(),
      adminListInstructorApplications(),
      adminListInstructors(),
    ]);

  return (
    <AdminDashboard
      lessonRequests={lessonRequests}
      bookings={bookings}
      reviews={reviews as any}
      applications={applications}
      instructors={instructors}
      alimtalkStatus={getAdminAlimtalkStatus()}
      demo={!isDbConfigured()}
    />
  );
}
