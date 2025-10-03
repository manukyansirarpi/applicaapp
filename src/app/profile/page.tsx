import HeadingGroup from "@/frontend/components/HeadingGroup/HeadingGroup";
import Profile from "@/frontend/components/Profile/Profile";

export default function ProfilePage() {
  return (
    <div>
      <HeadingGroup
        title="Personal Information"
        subtitle="Your basic details and contact information"
      />
      <Profile />
    </div>
  );
}
