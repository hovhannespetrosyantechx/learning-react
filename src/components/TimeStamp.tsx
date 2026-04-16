import { getTime } from "../utils/getTime";

function TimeStamp() {
  return (
    <p className="timestamp">Fetched at: {getTime()}</p>
  );
}

export default TimeStamp;