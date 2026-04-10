import { getTodaysDate } from "../utils/getDateHelper";
import { useUser } from "../context/UserContext";

export function Welcome() {
  const { currentUser } = useUser();
  return (
    <div className="welcome-section">
      <h1>Welcome back, {currentUser?.username}!</h1>
      <p>Today is {getTodaysDate()}</p>
      <span className="welcome-section__accent" aria-hidden="true" />
    </div>
  );
}
