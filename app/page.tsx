import fs from "node:fs";

const chapters = fs.readFileSync("content/cartilha.txt", "utf8").trim().split(/^# /m).filter(Boolean)
  .map((block) => {
    const [head, ...lines] = block.trim().split("\n");
    const [color, id, title] = head.split("|");
    return { color, id, title, lines };
  });

function Line({ text, color }: { text: string; color: string }) {
  if (text === "!foto")
    return (
      <figure>
        <img src="/coleira.jpg" alt="Coleira colorida com plaquinha gravada com o nome Luna" />
        <figcaption>Exemplo: nome do pet na frente e até dois contatos no verso. Para gatos, escolha um modelo com fecho de segurança.</figcaption>
        <a href="https://s.shopee.com.br/gSTSkzkMz" target="_blank" rel="noopener">Comprar na Shopee</a>
      </figure>
    );
  if (text.startsWith("## ")) return <h2>{text.slice(3)}</h2>;
  if (text.startsWith("> ")) return <blockquote className={color}>{text.slice(2)}</blockquote>;
  const label = text.match(/^(Tempo|Espaço|Orçamento|Família|Energia|Idade|Porte|Cuidados|Importante):/)?.[0];
  return <p>{label && <b>{label}</b>}{label ? text.slice(label.length) : text}</p>;
}

export default function Page() {
  return (
    <main>
      <header>
        <h1>Amor de verdade é responsabilidade</h1>
        <p>Guia de guarda responsável, adoção e proteção de cães e gatos</p>
        <img src="/capa.jpg" alt="Cachorro e gato dormindo juntos" />
        <p>Um compromisso com a vida, todos os dias.</p>
      </header>
      <div className="wrap">
        {chapters.map((c) => (
          <details key={c.id} id={c.id} className={c.color}>
            <summary>{c.title}</summary>
            <div>{c.lines.map((l, i) => <Line key={i} text={l} color={c.color} />)}</div>
          </details>
        ))}
      </div>
      <footer className="mint">
        <h2>Proteger os animais é um compromisso diário.</h2>
        <p>Seja parte dessa mudança. Adote com responsabilidade, identifique, castre com orientação veterinária e proteja.</p>
        <b>@cristali.pet</b>
        <p><small>Material educativo.</small></p>
      </footer>
    </main>
  );
}
