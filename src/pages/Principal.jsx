import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "../services/firebase";

export default function Principal() {
  const [dadosUsuario, setDadosUsuario] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        const docRef = doc(db, "usuarios", user.uid);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setDadosUsuario(docSnap.data());
        }
        setCarregando(false);
      } else {
        navigate("/");
      }
    });

    return () => unsubscribe();
  }, [navigate]);

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/");
  };

  if (carregando) {
    return <p style={{ textAlign: "center", marginTop: "40px" }}>Carregando dados...</p>;
  }

  return (
    <div style={{ maxWidth: "400px", margin: "40px auto", fontFamily: "sans-serif" }}>
      <h1>Página Principal</h1>
      {dadosUsuario ? (
        <div>
          <p><strong>Nome:</strong> {dadosUsuario.nome}</p>
          <p><strong>Sobrenome:</strong> {dadosUsuario.sobrenome}</p>
          <p><strong>Data de Nascimento:</strong> {dadosUsuario.dataNascimento}</p>
        </div>
      ) : (
        <p>Dados do usuário não encontrados.</p>
      )}
      <button onClick={handleLogout} style={{ marginTop: "16px" }}>Sair</button>
    </div>
  );
}
