import { BoostRegistrationInvitation } from "@/pages/event";
import { getBoostRegistrationInvitation } from "@/pages/event/boost-registration/Invitation/data";

export default function Home() {
  return (
    <>
      {/* Boost Registration */}
      <BoostRegistrationInvitation surfaceData={getBoostRegistrationInvitation} />
    </>
  );
}
