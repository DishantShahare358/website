import Candidate from "./_components/candidate";
import { Metadata } from "next";

export const metadata = {
  title: "Hyreso | Find Your Dream Job in 10 Seconds",
  description:
    "Apply smarter, faster, and more efficiently with Hyreso. Scroll through jobs like Reels, filter easily, and apply in one click.",
  keywords:
    "job search, recruitment, AI job matching, career opportunities, employment",
};

const Home = () => {
  return (
    <div>
      <Candidate />
    </div>
  );
};

export default Home;
