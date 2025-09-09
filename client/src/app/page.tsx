import AiFeatures from "@/components/home/AiFeatures";
import Banner from "@/components/home/Banner";
import DesignTypes from "@/components/home/DesignTypes";
import Header from "@/components/home/Header";
import RecentDesign from "@/components/home/RecentDesign";
import Sidebar from "@/components/home/Sidebar";

export default function Home() {
  return (
    <div className=" min-h-screen flex">
      <Sidebar />
      <div className=" flex flex-col  ml-[72px] flex-1">
        <Header />
        <main className=" p-6 flex flex-col overflow-y-auto">
          <Banner />
          <DesignTypes/>
          <AiFeatures/>
          <RecentDesign/>
        </main>
      </div>
    </div>
  );
}
