// import { useUser } from "../context/UserContext";
import { ActivitySection } from "./ActivitySection";
import { CardGrid } from "./CardGrid";
import { Welcome } from "./WeclomeSection";


export const Dashboard = () => {
//   const { currentUser } = useUser();
  return (
    <main className="dashboard">
      <Welcome />
      <CardGrid />
      <ActivitySection />
    </main>
  );
};
