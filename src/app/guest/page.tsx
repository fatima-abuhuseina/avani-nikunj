import type { Metadata } from "next";
import WeddingInvitation from "../components/WeddingInvitation";

export const metadata: Metadata = {
  title: "Avani & Dr. Nikunj — Wedding Invitation",
  description: "You are cordially invited to celebrate the wedding of Avani & Dr. Nikunj on 26th January 2027 in Ahmedabad.",
  openGraph: {
    title: "Avani & Dr. Nikunj — Wedding Celebration",
    description: "Celebrate with us on 26th January 2027 in Ahmedabad.",
    images: ["/cards/avani/hero_bg.jpg"],
  },
};

export default function GuestPage() {
  return <WeddingInvitation guest />;
}
