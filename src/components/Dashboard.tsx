import { useUser } from "../context/UserContext";
import { getTodaysDate } from "../utils/getDateHelper";

export const Dashboard = () => {
  const { currentUser } = useUser();
  return (
    <main>
      <div>
        <h1>Welcome back, {currentUser?.username} !</h1>
        <p>Today is {getTodaysDate()}</p>
      </div>
      <div></div>
      <div></div>// activity
    </main>
  );
};
