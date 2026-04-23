import { useState, useEffect } from "react";
import ProdutoCard from "../components/ProdutoCard";

function Home() {
  const [produtos, setProdutos] = useState([]);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    nome: "",
    preco: "",
    descricao: "",
  });

  // Simulação de API
  useEffect(() => {
    setTimeout(() => {
      setProdutos([
        {
          nome: "Camiseta",
          preco: 49.9,
          descricao: "Camiseta confortável",
          imagem: "https://via.placeholder.com/150",
        },
        {
          nome: "Tênis",
          preco: 199.9,
          descricao: "Tênis esportivo",
          imagem: "https://via.placeholder.com/150",
        },
      ]);
      setLoading(false);
    }, 2000);
  }, []);

  // Atualiza formulário
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  // Enviar formulário
  function handleSubmit(e) {
    e.preventDefault();

    const novoProduto = {
      ...form,
      imagem: "https://via.placeholder.com/150",
    };

    setProdutos([...produtos, novoProduto]);

    setForm({ nome: "", preco: "", descricao: "" });
  }

  return (
    <div>
      <h1>Catálogo de Produtos</h1>

      {/* Formulário */}
      <form onSubmit={handleSubmit}>
        <input
          name="nome"
          placeholder="Nome"
          value={form.nome}
          onChange={handleChange}
          required
        />
        <input
          name="preco"
          placeholder="Preço"
          value={form.preco}
          onChange={handleChange}
          required
        />
        <textarea
          name="descricao"
          placeholder="Descrição"
          value={form.descricao}
          onChange={handleChange}
          required
        />
        <button type="submit">Adicionar</button>
      </form>

      {/* Listagem */}
      {loading ? (
        <p>Carregando...</p>
      ) : (
        <div className="grid">
          {produtos.map((produto, index) => (
            <ProdutoCard key={index} {...produto} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;