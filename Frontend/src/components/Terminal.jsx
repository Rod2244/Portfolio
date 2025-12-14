import useTypewriter from "../hooks/useTypewriter";

export default function Terminal() {
  const text = useTypewriter(
    "> Initializing portfolio...\n> Loading skills...\n> Welcome, Player One",
    40
  );

  return (
    <div className="bg-black border border-neon rounded-lg p-4 font-mono text-green-400 whitespace-pre-line">
      {text}
    </div>
  );
}
