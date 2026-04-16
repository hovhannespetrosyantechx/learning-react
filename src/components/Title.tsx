interface Props {
  text: string;
}

function Title({ text }: Props) {
  return <h1 className="title">{text}</h1>;
}

export default Title;