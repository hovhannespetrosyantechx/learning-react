import TimeStamp from "./TimeStamp";

interface Props {
  fact: string;
}

function FactCard({ fact }: Props) {
  return (
    <div className="fact-card">
      <p className="fact-text">{fact}</p>
      <TimeStamp />
    </div>
  );
}

export default FactCard;