"use client";

import { useMemo, useState } from "react";
import { Sparkles, Shirt, Tag, MessageCircle, Package, TrendingUp, Copy, Check, Plus, WandSparkles } from "lucide-react";

type Listing = { title: string; description: string; price: string };

export default function Home() {
  const [category, setCategory] = useState("Vêtements");
  const [brand, setBrand] = useState("");
  const [item, setItem] = useState("");
  const [size, setSize] = useState("");
  const [condition, setCondition] = useState("Très bon état");
  const [details, setDetails] = useState("");
  const [price, setPrice] = useState("20");
  const [listing, setListing] = useState<Listing | null>(null);
  const [copied, setCopied] = useState(false);
  const [tab, setTab] = useState("create");
  const [sales, setSales] = useState<{name:string;amount:number}[]>([]);
  const revenue = useMemo(() => sales.reduce((sum, sale) => sum + sale.amount, 0), [sales]);

  function generate() {
    const name = [brand, item].filter(Boolean).join(" ") || "Article";
    const title = [brand, item, size && `taille ${size}`].filter(Boolean).join(" ").slice(0, 80);
    const description = [
      `${name} — ${condition.toLowerCase()}.`,
      size ? `Taille : ${size}.` : "",
      details.trim(),
      "Envoi soigné et rapide. N’hésite pas à me contacter si tu as une question !"
    ].filter(Boolean).join("\\n\\n");
    setListing({ title, description, price });
    setCopied(false);
  }

  async function copyListing() {
    if (!listing) return;
    await navigator.clipboard.writeText(`${listing.title}\\n\\n${listing.description}\\n\\nPrix conseillé : ${listing.price} €`);
    setCopied(true);
  }

  return <main className="shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-icon"><Sparkles size={20}/></div><div><strong>Vinted Assistant</strong><small>TON COPILOTE DE VENTE</small></div></div>
      <div className="nav-label">ESPACE VENDEUR</div>
      <button className={tab === "create" ? "nav active" : "nav"} onClick={() => setTab("create")}><WandSparkles size={18}/> Créer une annonce</button>
      <button className={tab === "sales" ? "nav active" : "nav"} onClick={() => setTab("sales")}><TrendingUp size={18}/> Mes ventes</button>
      <div className="sidebar-note"><Sparkles size={17}/><strong>Tu gardes le contrôle</strong><p>L’assistant prépare tes annonces. Tu vérifies et publies toi-même sur Vinted.</p></div>
      <div className="side-foot">VERSION BÊTA · 0.1.0</div>
    </aside>
    <section className="main">
      <header className="topbar"><span>ESPACE PERSONNEL</span><div className="avatar">VA</div></header>
      {tab === "create" ? <>
        <div className="intro"><div className="eyebrow"><span className="dot"/> TON ASSISTANT IA</div><h1>Vends mieux,<br/><em>sans perdre de temps.</em></h1><p>Décris ton article et prépare une annonce claire en quelques secondes.</p></div>
        <div className="workspace">
          <section className="panel form-panel"><div className="panel-heading"><div className="heading-icon"><Shirt size={19}/></div><div><h2>Décris ton article</h2><p>Quelques informations suffisent pour commencer.</p></div></div>
            <label>CATÉGORIE</label><select value={category} onChange={e=>setCategory(e.target.value)}><option>Vêtements</option><option>Chaussures</option><option>Sacs</option><option>Accessoires</option><option>Maison</option><option>Autre</option></select>
            <div className="two"><div><label>MARQUE</label><input value={brand} onChange={e=>setBrand(e.target.value)} placeholder="Ex. Zara, Nike..."/></div><div><label>TAILLE</label><input value={size} onChange={e=>setSize(e.target.value)} placeholder="Ex. M, 38..."/></div></div>
            <label>NOM DE L’ARTICLE</label><input value={item} onChange={e=>setItem(e.target.value)} placeholder="Ex. Pull en maille, jean droit..."/>
            <label>ÉTAT</label><select value={condition} onChange={e=>setCondition(e.target.value)}><option>Neuf avec étiquette</option><option>Neuf sans étiquette</option><option>Très bon état</option><option>Bon état</option><option>Satisfaisant</option></select>
            <label>DÉTAILS À AJOUTER <span className="optional">OPTIONNEL</span></label><textarea value={details} onChange={e=>setDetails(e.target.value)} placeholder="Couleur, coupe, matière, petits défauts éventuels..." rows={3}/>
            <label>PRIX ENVISAGÉ (€)</label><input type="number" min="0" value={price} onChange={e=>setPrice(e.target.value)}/>
            <button className="generate" onClick={generate}><Sparkles size={17}/> Préparer mon annonce</button>
            <p className="disclaimer">Les textes et prix sont des suggestions à vérifier avant publication.</p>
          </section>
          <section className="panel result-panel"><div className="panel-heading"><div className="heading-icon lilac"><Tag size={19}/></div><div><h2>Ton annonce</h2><p>Le résultat apparaîtra ici.</p></div></div>
            {listing ? <div className="result"><div className="success"><Check size={15}/> BROUILLON PRÊT À RELIRE</div><div className="preview-label">TITRE</div><h3>{listing.title || "Ton article"}</h3><div className="preview-label">DESCRIPTION</div><p className="description">{listing.description}</p><div className="price-box"><span>PRIX ENVISAGÉ</span><strong>{listing.price || "0"} €</strong></div><button className="copy" onClick={copyListing}>{copied ? <Check size={16}/> : <Copy size={16}/>} {copied ? "Copié !" : "Copier l’annonce"}</button></div> : <div className="empty"><div className="empty-icon"><WandSparkles size={25}/></div><strong>Prêt à donner vie à ton annonce ?</strong><p>Complète les informations à gauche, puis clique sur « Préparer mon annonce ».</p><div className="empty-steps"><span><b>01</b> Décris ton article</span><span><b>02</b> Génère ton brouillon</span><span><b>03</b> Relis et publie sur Vinted</span></div></div>}
          </section>
        </div>
        <div className="tip"><MessageCircle size={18}/><p><strong>Petit conseil</strong> : des photos nettes, une description honnête et les mesures de l’article aident les acheteurs à se décider.</p></div>
      </> : <>
        <div className="intro"><div className="eyebrow"><span className="dot"/> SUIVI DE TON ACTIVITÉ</div><h1>Tes ventes,<br/><em>en un coup d’œil.</em></h1><p>Note tes ventes pour suivre ton chiffre d’affaires.</p></div>
        <div className="stats"><div className="panel stat"><span>VENTES ENREGISTRÉES</span><strong>{sales.length}</strong><small>Articles vendus</small></div><div className="panel stat"><span>CHIFFRE D’AFFAIRES</span><strong>{revenue.toFixed(2)} €</strong><small>Total des montants saisis</small></div></div>
        <section className="panel sales-panel"><h2><Package size={18}/> Ajouter une vente</h2><form onSubmit={e=>{e.preventDefault();const f=e.currentTarget;const d=new FormData(f);setSales([...sales,{name:String(d.get("name")),amount:Number(d.get("amount"))}]);f.reset();}}><input name="name" required placeholder="Nom de l’article"/><input name="amount" required type="number" min="0" step="0.01" placeholder="Montant en €"/><button className="generate"><Plus size={16}/> Ajouter</button></form>{sales.map((s,i)=><div className="sale-row" key={i}><span>{s.name}</span><strong>{s.amount.toFixed(2)} €</strong></div>)}{sales.length===0&&<p className="muted">Aucune vente enregistrée pour le moment.</p>}</section>
      </>}
      <footer>VINTED ASSISTANT <span>·</span> UN OUTIL INDÉPENDANT, NON AFFILIÉ À VINTED</footer>
    </section>
  </main>;
}
