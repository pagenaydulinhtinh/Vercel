 "use client";

import { useMemo, useState } from "react";
import {
  Search, SlidersHorizontal, Sparkles, Moon, Star, Orbit, BookOpen,
  Heart, X, ArrowUpRight, Plus, ChevronDown, Library, WandSparkles
} from "lucide-react";

type Entry = {
  id: number;
  name: string;
  category: string;
  status: "Đang theo dõi" | "Hoàn thành" | "Để dành";
  description: string;
  icon: string;
  color: string;
};

const initialEntries: Entry[] = [
  { id: 1, name: "Vườn sao rơi", category: "Sách", status: "Đang theo dõi", description: "Một chuyến du hành dịu dàng qua những miền ký ức và các vì sao xa.", icon: "✦", color: "lilac" },
  { id: 2, name: "Moonlight Archive", category: "Phim", status: "Để dành", description: "Kho lưu trữ bí mật chỉ mở ra khi mặt trăng lên cao.", icon: "☾", color: "pink" },
  { id: 3, name: "Những ngày màu lavender", category: "Truyện", status: "Hoàn thành", description: "Câu chuyện nhỏ về tình bạn, những lá thư và mùa hè tím biếc.", icon: "✿", color: "peach" },
  { id: 4, name: "Orbit of Us", category: "Anime", status: "Đang theo dõi", description: "Hai tâm hồn lạc quỹ đạo tìm thấy nhau giữa vũ trụ rộng lớn.", icon: "◎", color: "blue" },
  { id: 5, name: "The Stardust Notes", category: "Âm nhạc", status: "Để dành", description: "Một playlist dành cho những buổi tối chậm rãi và đầy mộng mơ.", icon: "♫", color: "mint" },
  { id: 6, name: "Tiệm bánh trên mây", category: "Khác", status: "Hoàn thành", description: "Một góc nhỏ ngọt ngào, nơi mọi điều kỳ diệu đều có thể xảy ra.", icon: "♡", color: "rose" },
];

const categories = ["Tất cả", "Sách", "Truyện", "Phim", "Anime", "Âm nhạc", "Khác"];
const statuses = ["Tất cả trạng thái", "Đang theo dõi", "Hoàn thành", "Để dành"];

export default function Home() {
  const [entries, setEntries] = useState(initialEntries);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Tất cả");
  const [status, setStatus] = useState("Tất cả trạng thái");
  const [selected, setSelected] = useState<Entry | null>(null);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ name: "", category: "Sách", status: "Đang theo dõi" as Entry["status"], description: "" });

  const filtered = useMemo(() => entries.filter((item) => {
    const matchesQuery = `${item.name} ${item.category} ${item.description}`.toLowerCase().includes(query.toLowerCase());
    return matchesQuery && (category === "Tất cả" || item.category === category) && (status === "Tất cả trạng thái" || item.status === status);
  }), [entries, query, category, status]);

  const addEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    const colors = ["lilac", "pink", "peach", "blue", "mint", "rose"];
    setEntries([{ ...form, id: Date.now(), name: form.name.trim(), icon: "✧", color: colors[entries.length % colors.length] }, ...entries]);
    setForm({ name: "", category: "Sách", status: "Đang theo dõi", description: "" });
    setShowAdd(false);
  };

  return (
    <main className="page-shell">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#"><span className="brand-mark"><Moon size={19} /></span><span>LUNA<span className="brand-light">LIBRARY</span></span></a>
        <nav><a href="#library">Thư viện</a><a href="#about">Giới thiệu</a></nav>
        <button className="tiny-button" onClick={() => setShowAdd(true)}><Plus size={16} /> Thêm mục</button>
      </header>

      <section className="hero">
        <div className="hero-stars"><Star className="star-a" /><Sparkles className="star-b" /><Star className="star-c" /></div>
        <div className="eyebrow"><span className="eyebrow-line" /> YOUR LITTLE UNIVERSE <span className="eyebrow-line" /></div>
        <h1>Một vũ trụ<br /><em>của riêng bạn.</em></h1>
        <p className="hero-copy">Gom nhặt những điều bạn yêu thích, lưu giữ chúng<br className="desktop-break" /> trong một góc ngân hà thật dịu dàng.</p>
        <div className="hero-orbit"><div className="orbit-ring ring-one" /><div className="orbit-ring ring-two" /><div className="planet"><Moon size={31} fill="currentColor" /></div><span className="orbit-dot dot-one" /><span className="orbit-dot dot-two" /><span className="orbit-dot dot-three" /></div>
        <div className="hero-caption">✧ MADE OF MEMORIES & STARDUST ✧</div>
      </section>

      <section className="stats-row">
        <div className="stat-card"><span className="stat-icon"><Library size={17} /></span><div><strong>{entries.length.toString().padStart(2, "0")}</strong><small>Tổng số mục</small></div></div>
        <div className="stat-card"><span className="stat-icon pink-icon"><Heart size={17} /></span><div><strong>{entries.filter(x => x.status === "Đang theo dõi").length.toString().padStart(2, "0")}</strong><small>Đang theo dõi</small></div></div>
        <div className="stat-card"><span className="stat-icon gold-icon"><Sparkles size={17} /></span><div><strong>{entries.filter(x => x.status === "Hoàn thành").length.toString().padStart(2, "0")}</strong><small>Đã hoàn thành</small></div></div>
      </section>

      <section className="library-section" id="library">
        <div className="section-heading"><div><div className="section-kicker"><Sparkles size={13} /> THE COLLECTION</div><h2>Khám phá thư viện <span>✧</span></h2><p>Mỗi mục nhỏ là một vì sao trong thế giới của bạn.</p></div><button className="add-button" onClick={() => setShowAdd(true)}><Plus size={17} /> Thêm vào thư viện</button></div>

        <div className="search-panel">
          <div className="search-box"><Search size={19} /><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Tìm kiếm tên, thể loại hoặc từ khóa..." /><kbd>⌘ K</kbd></div>
          <div className="filter-label"><SlidersHorizontal size={15} /> LỌC THEO</div>
          <div className="filter-row"><div className="category-pills">{categories.map(c => <button key={c} onClick={() => setCategory(c)} className={`pill ${category === c ? "active" : ""}`}>{c}</button>)}</div>
            <label className="select-wrap"><select value={status} onChange={e => setStatus(e.target.value)}>{statuses.map(s => <option key={s}>{s}</option>)}</select><ChevronDown size={14} /></label>
          </div>
        </div>

        <div className="results-line"><span><b>{filtered.length}</b> kết quả được tìm thấy</span><span className="sort-note"><Orbit size={13} /> YOUR GALAXY, YOUR RULES</span></div>
        {filtered.length ? <div className="card-grid">{filtered.map(item => <article className="entry-card" key={item.id} onClick={() => setSelected(item)}>
          <div className={`card-art ${item.color}`}><div className="art-stars">✦　·　✧</div><div className="art-orb">{item.icon}</div><span className="art-sparkle">✧</span><span className="art-number">NO. {String(item.id).padStart(3, "0")}</span></div>
          <div className="card-content"><div className="card-meta"><span className="category-tag">{item.category}</span><span className={`status-dot ${item.status === "Hoàn thành" ? "done" : item.status === "Để dành" ? "later" : ""}`}><i />{item.status}</span></div><h3>{item.name}</h3><p>{item.description || "Chưa có mô tả cho mục này."}</p><div className="card-bottom"><span>KHÁM PHÁ CHI TIẾT</span><ArrowUpRight size={16} /></div></div>
        </article>)}</div> : <div className="empty-state"><span>☾</span><h3>Chưa tìm thấy vì sao này...</h3><p>Thử từ khóa khác hoặc thay đổi bộ lọc nhé.</p><button onClick={() => {setQuery("");setCategory("Tất cả");setStatus("Tất cả trạng thái");}}>Xóa bộ lọc</button></div>}
      </section>

      <footer id="about"><div className="footer-moon">☾</div><div><strong>LUNA LIBRARY</strong><p>Made with a little stardust and lots of love.</p></div><span className="footer-right">✧ KEEP YOUR WONDER ✧</span></footer>

      {selected && <div className="modal-backdrop" onClick={() => setSelected(null)}><div className="detail-modal" onClick={e => e.stopPropagation()}><button className="close-button" onClick={() => setSelected(null)}><X size={18} /></button><div className={`detail-art ${selected.color}`}><span>{selected.icon}</span><small>✧ A LITTLE PIECE OF YOUR UNIVERSE ✧</small></div><div className="detail-body"><div className="card-meta"><span className="category-tag">{selected.category}</span><span className={`status-dot ${selected.status === "Hoàn thành" ? "done" : selected.status === "Để dành" ? "later" : ""}`}><i />{selected.status}</span></div><h2>{selected.name}</h2><p>{selected.description || "Chưa có mô tả cho mục này."}</p><button className="modal-action" onClick={() => setSelected(null)}>Đóng lại <Sparkles size={15} /></button></div></div></div>}

      {showAdd && <div className="modal-backdrop" onClick={() => setShowAdd(false)}><form className="add-modal" onSubmit={addEntry} onClick={e => e.stopPropagation()}><button type="button" className="close-button" onClick={() => setShowAdd(false)}><X size={18} /></button><div className="section-kicker"><WandSparkles size={14} /> ADD A NEW STAR</div><h2>Thêm một vì sao mới</h2><p className="form-intro">Lưu giữ thêm một điều bạn yêu thích vào ngân hà nhé.</p><label>Tên nội dung<input required value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Tên mục bạn muốn lưu..." /></label><div className="form-two"><label>Thể loại<select value={form.category} onChange={e => setForm({...form, category: e.target.value})}>{categories.filter(c => c !== "Tất cả").map(c => <option key={c}>{c}</option>)}</select></label><label>Trạng thái<select value={form.status} onChange={e => setForm({...form, status: e.target.value as Entry["status"]})}><option>Đang theo dõi</option><option>Hoàn thành</option><option>Để dành</option></select></label></div><label>Mô tả ngắn<textarea rows={3} value={form.description} onChange={e => setForm({...form, description: e.target.value})} placeholder="Viết vài dòng về mục này..." /></label><button className="submit-button" type="submit"><Plus size={17} /> Thêm vào thư viện</button></form></div>}
    </main>
  );
}
