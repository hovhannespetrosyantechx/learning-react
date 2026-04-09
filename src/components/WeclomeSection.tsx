import { getTodaysDate } from "../utils/getDateHelper";
import { useUser } from "../context/UserContext";

export function Welcome() {
  const { currentUser } = useUser();
  return (
    <div>
      <h1>Welcome back, {currentUser?.username} !</h1>
      <p>Today is {getTodaysDate()}</p>
    </div>
  );
}
