"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Search, SlidersHorizontal, Sparkles, Moon, Star, Orbit,
  Heart, X, ArrowUpRight, Plus, ChevronDown, Library,
  WandSparkles, Pencil, Trash2, Tag, Check
} from "lucide-react";

type Status = "Đang theo dõi" | "Hoàn thành" | "Để dành";

type Entry = {
  id: number;
  name: string;
  category: string;
  tags: string[];
  status: Status;
  description: string;
  icon: string;
  color: string;
};

const STORAGE_KEY = "luna-library-entries";
const TAG_STORAGE_KEY = "luna-library-custom-tags";

const categories = [
  "Sách",
  "Truyện",
  "Phim",
  "Anime",
  "Âm nhạc",
  "Nhân vật",
  "Couple",
  "Fandom",
  "Khác",
];

const defaultTags: Record<string, string[]> = {
  Sách: ["Tận thế", "No CP", "Cổ đại", "Hiện đại", "Trinh thám", "Kinh dị", "Fantasy", "Lãng mạn"],
  Truyện: ["Tận thế", "No CP", "Cổ đại", "Hiện đại", "Vô hạn lưu", "Đam mỹ", "Ngôn tình", "Bách hợp", "Xuyên không", "Trọng sinh", "Tu tiên", "Hệ thống", "Học đường"],
  Phim: ["Tận thế", "Cổ trang", "Hiện đại", "Trinh thám", "Kinh dị", "Tình cảm", "Hành động", "Viễn tưởng", "Hài hước"],
  Anime: ["Fantasy", "Romance", "Slice of Life", "Isekai", "Shounen", "Shoujo", "Psychological", "Hành động"],
  "Âm nhạc": ["Pop", "Ballad", "Rock", "OST", "Indie", "Lo-fi", "Nhạc phim"],
  Nhân vật: ["Nam", "Nữ", "Phản diện", "Chính diện", "Yêu thích"],
  Couple: ["BL", "BG", "GL", "Canon", "Non-canon"],
  Fandom: ["Anime", "Game", "Truyện", "Phim", "Âm nhạc"],
  Khác: ["Yêu thích", "Sưu tầm", "Khác"],
};

const statuses: Status[] = [
  "Đang theo dõi",
  "Hoàn thành",
  "Để dành",
];

const initialEntries: Entry[] = [
  {
    id: 1,
    name: "Vườn sao rơi",
    category: "Sách",
    tags: ["Fantasy", "Lãng mạn"],
    status: "Đang theo dõi",
    description: "Một chuyến du hành dịu dàng qua những miền ký ức và các vì sao xa.",
    icon: "✦",
    color: "lilac",
  },
  {
    id: 2,
    name: "Mạt Lộ Sinh Tồn: Tận Cùng Tuyến Lộ
",
    category: "Phim",
    tags: ["Mạt thế", "Sinh tồn", "NO CP"],
    status: "Đang theo dõi",
    description: "https://www.facebook.com/watch/?ref=saved&v=1093728880361887",
    icon: "☾",
    color: "pink",
  },
  {
    id: 3,
    name: "Những ngày màu lavender",
    category: "Truyện",
    tags: ["Hiện đại", "No CP"],
    status: "Hoàn thành",
    description: "Câu chuyện nhỏ về tình bạn, những lá thư và mùa hè tím biếc.",
    icon: "✿",
    color: "peach",
  },
  {
    id: 4,
    name: "Orbit of Us",
    category: "Anime",
    tags: ["Romance", "Fantasy"],
    status: "Đang theo dõi",
    description: "Hai tâm hồn lạc quỹ đạo tìm thấy nhau giữa vũ trụ rộng lớn.",
    icon: "◎",
    color: "blue",
  },
  {
    id: 5,
    name: "The Stardust Notes",
    category: "Âm nhạc",
    tags: ["Lo-fi", "Indie"],
    status: "Để dành",
    description: "Một playlist dành cho những buổi tối chậm rãi và đầy mộng mơ.",
    icon: "♫",
    color: "mint",
  },
  {
    id: 6,
    name: "Tiệm bánh trên mây",
    category: "Khác",
    tags: ["Yêu thích"],
    status: "Hoàn thành",
    description: "Một góc nhỏ ngọt ngào, nơi mọi điều kỳ diệu đều có thể xảy ra.",
    icon: "♡",
    color: "rose",
  },
];

const colors = ["lilac", "pink", "peach", "blue", "mint", "rose"];

const emptyForm = {
  name: "",
  category: "Sách",
  tags: [] as string[],
  status: "Đang theo dõi" as Status,
  description: "",
};

export default function Home() {
  const [entries, setEntries] = useState<Entry[]>(initialEntries);
  const [customTags, setCustomTags] = useState<Record<string, string[]>>({});
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Tất cả");
  const [status, setStatus] = useState("Tất cả trạng thái");
  const [tagFilter, setTagFilter] = useState("Tất cả thể loại");

  const [selected, setSelected] = useState<Entry | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [newTag, setNewTag] = useState("");

  // Đọc dữ liệu đã lưu trong trình duyệt
  useEffect(() => {
    try {
      const savedEntries = localStorage.getItem(STORAGE_KEY);
      const savedTags = localStorage.getItem(TAG_STORAGE_KEY);

      if (savedEntries) setEntries(JSON.parse(savedEntries));
      if (savedTags) setCustomTags(JSON.parse(savedTags));
    } catch {
      console.warn("Không thể đọc dữ liệu Luna Library.");
    }
  }, []);

  // Tự lưu dữ liệu khi có thay đổi
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  }, [entries]);

  useEffect(() => {
    localStorage.setItem(TAG_STORAGE_KEY, JSON.stringify(customTags));
  }, [customTags]);

  const availableTags = useMemo(() => {
    if (category === "Tất cả") {
      return Array.from(
        new Set([
          ...Object.values(defaultTags).flat(),
          ...Object.values(customTags).flat(),
        ])
      );
    }

    return Array.from(
      new Set([
        ...(defaultTags[category] || []),
        ...(customTags[category] || []),
      ])
    );
  }, [category, customTags]);

  const filtered = useMemo(() => {
    return entries.filter((item) => {
      const text = [
        item.name,
        item.category,
        item.description,
        ...item.tags,
      ].join(" ").toLowerCase();

      const matchesQuery = text.includes(query.toLowerCase());
      const matchesCategory =
        category === "Tất cả" || item.category === category;
      const matchesStatus =
        status === "Tất cả trạng thái" || item.status === status;
      const matchesTag =
        tagFilter === "Tất cả thể loại" || item.tags.includes(tagFilter);

      return matchesQuery && matchesCategory && matchesStatus && matchesTag;
    });
  }, [entries, query, category, status, tagFilter]);

  const openAdd = () => {
    setEditingId(null);
    setForm(emptyForm);
    setNewTag("");
    setShowForm(true);
  };

  const openEdit = (item: Entry) => {
    setEditingId(item.id);
    setForm({
      name: item.name,
      category: item.category,
      tags: [...item.tags],
      status: item.status,
      description: item.description,
    });
    setSelected(null);
    setNewTag("");
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
    setNewTag("");
  };

  const toggleTag = (tag: string) => {
    setForm((old) => ({
      ...old,
      tags: old.tags.includes(tag)
        ? old.tags.filter((item) => item !== tag)
        : [...old.tags, tag],
    }));
  };

  const addCustomTag = () => {
    const tag = newTag.trim();
    if (!tag) return;

    const exists = [
      ...(defaultTags[form.category] || []),
      ...(customTags[form.category] || []),
    ].some((item) => item.toLowerCase() === tag.toLowerCase());

    if (exists) {
      alert("Thể loại này đã tồn tại rồi nhé!");
      return;
    }

    setCustomTags((old) => ({
      ...old,
      [form.category]: [...(old[form.category] || []), tag],
    }));

    setForm((old) => ({
      ...old,
      tags: [...old.tags, tag],
    }));

    setNewTag("");
  };

  const saveEntry = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!form.name.trim()) return;

    if (editingId !== null) {
      setEntries((old) =>
        old.map((item) =>
          item.id === editingId
            ? { ...item, ...form, name: form.name.trim() }
            : item
        )
      );
    } else {
      const newEntry: Entry = {
        ...form,
        id: Date.now(),
        name: form.name.trim(),
        icon: "✧",
        color: colors[entries.length % colors.length],
      };

      setEntries((old) => [newEntry, ...old]);
    }

    closeForm();
  };

  const deleteEntry = (id: number) => {
    if (!window.confirm("Bạn có chắc muốn xóa mục này không?")) return;

    setEntries((old) => old.filter((item) => item.id !== id));
    setSelected(null);
  };

  const resetFilters = () => {
    setQuery("");
    setCategory("Tất cả");
    setStatus("Tất cả trạng thái");
    setTagFilter("Tất cả thể loại");
  };

  return (
    <main className="page-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="topbar">
        <a className="brand" href="#">
          <span className="brand-mark"><Moon size={19} /></span>
          <span>LUNA<span className="brand-light">LIBRARY</span></span>
        </a>

        <nav>
          <a href="#library">Thư viện</a>
          <a href="#about">Giới thiệu</a>
        </nav>

        <button className="tiny-button" onClick={openAdd}>
          <Plus size={16} /> Thêm mục
        </button>
      </header>

      <section className="hero">
        <div className="hero-stars">
          <Star className="star-a" />
          <Sparkles className="star-b" />
          <Star className="star-c" />
        </div>

        <div className="eyebrow">
          <span className="eyebrow-line" />
          YOUR LITTLE UNIVERSE
          <span className="eyebrow-line" />
        </div>

        <h1>Một vũ trụ<br /><em>của riêng bạn.</em></h1>

        <p className="hero-copy">
          Gom nhặt những điều bạn yêu thích, lưu giữ chúng
          <br className="desktop-break" />
          trong một góc ngân hà thật dịu dàng.
        </p>

        <div className="hero-orbit">
          <div className="orbit-ring ring-one" />
          <div className="orbit-ring ring-two" />
          <div className="planet"><Moon size={31} fill="currentColor" /></div>
          <span className="orbit-dot dot-one" />
          <span className="orbit-dot dot-two" />
          <span className="orbit-dot dot-three" />
        </div>

        <div className="hero-caption">
          ✧ MADE OF MEMORIES & STARDUST ✧
        </div>
      </section>

      <section className="stats-row">
        <div className="stat-card">
          <span className="stat-icon"><Library size={17} /></span>
          <div>
            <strong>{entries.length.toString().padStart(2, "0")}</strong>
            <small>Tổng số mục</small>
          </div>
        </div>

        <div className="stat-card">
          <span className="stat-icon pink-icon"><Heart size={17} /></span>
          <div>
            <strong>
              {entries.filter((x) => x.status === "Đang theo dõi").length.toString().padStart(2, "0")}
            </strong>
            <small>Đang theo dõi</small>
          </div>
        </div>

        <div className="stat-card">
          <span className="stat-icon gold-icon"><Sparkles size={17} /></span>
          <div>
            <strong>
              {entries.filter((x) => x.status === "Hoàn thành").length.toString().padStart(2, "0")}
            </strong>
            <small>Đã hoàn thành</small>
          </div>
        </div>
      </section>

      <section className="library-section" id="library">
        <div className="section-heading">
          <div>
            <div className="section-kicker">
              <Sparkles size={13} /> THE COLLECTION
            </div>
            <h2>Khám phá thư viện <span>✧</span></h2>
            <p>Mỗi mục nhỏ là một vì sao trong thế giới của bạn.</p>
          </div>

          <button className="add-button" onClick={openAdd}>
            <Plus size={17} /> Thêm vào thư viện
          </button>
        </div>

        <div className="search-panel">
          <div className="search-box">
            <Search size={19} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm tên, thể loại hoặc từ khóa..."
            />
          </div>

          <div className="filter-label">
            <SlidersHorizontal size={15} /> LỌC THEO DANH MỤC
          </div>

          <div className="filter-row">
            <div className="category-pills">
              {["Tất cả", ...categories].map((c) => (
                <button
                  key={c}
                  onClick={() => {
                    setCategory(c);
                    setTagFilter("Tất cả thể loại");
                  }}
                  className={`pill ${category === c ? "active" : ""}`}
                >
                  {c}
                </button>
              ))}
            </div>

            <label className="select-wrap">
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option>Tất cả trạng thái</option>
                {statuses.map((s) => <option key={s}>{s}</option>)}
              </select>
              <ChevronDown size={14} />
            </label>
          </div>

          <div className="filter-label">
            <Tag size={15} /> LỌC THEO THỂ LOẠI CHI TIẾT
          </div>

          <div className="category-pills">
            <button
              className={`pill ${tagFilter === "Tất cả thể loại" ? "active" : ""}`}
              onClick={() => setTagFilter("Tất cả thể loại")}
            >
              Tất cả thể loại
            </button>

            {availableTags.map((tag) => (
              <button
                key={tag}
                className={`pill ${tagFilter === tag ? "active" : ""}`}
                onClick={() => setTagFilter(tag)}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        <div className="results-line">
          <span><b>{filtered.length}</b> kết quả được tìm thấy</span>
          <span className="sort-note">
            <Orbit size={13} /> YOUR GALAXY, YOUR RULES
          </span>
        </div>

        {filtered.length ? (
          <div className="card-grid">
            {filtered.map((item) => (
              <article
                className="entry-card"
                key={item.id}
                onClick={() => setSelected(item)}
              >
                <div className={`card-art ${item.color}`}>
                  <div className="art-stars">✦　·　✧</div>
                  <div className="art-orb">{item.icon}</div>
                  <span className="art-sparkle">✧</span>
                  <span className="art-number">
                    NO. {String(item.id).padStart(3, "0")}
                  </span>
                </div>

                <div className="card-content">
                  <div className="card-meta">
                    <span className="category-tag">{item.category}</span>
                    <span className={`status-dot ${
                      item.status === "Hoàn thành"
                        ? "done"
                        : item.status === "Để dành" ? "later" : ""
                    }`}>
                      <i />{item.status}
                    </span>
                  </div>

                  <h3>{item.name}</h3>
                  <p>{item.description || "Chưa có mô tả cho mục này."}</p>

                  <div className="entry-tags">
                    {item.tags.map((tag) => (
                      <span key={tag}>#{tag}</span>
                    ))}
                  </div>

                  <div className="card-bottom">
                    <span>KHÁM PHÁ CHI TIẾT</span>
                    <ArrowUpRight size={16} />
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <span>☾</span>
            <h3>Chưa tìm thấy vì sao này...</h3>
            <p>Thử từ khóa khác hoặc thay đổi bộ lọc nhé.</p>
            <button onClick={resetFilters}>Xóa bộ lọc</button>
          </div>
        )}
      </section>

      <footer id="about">
        <div className="footer-moon">☾</div>
        <div>
          <strong>LUNA LIBRARY</strong>
          <p>Made with a little stardust and lots of love.</p>
        </div>
        <span className="footer-right">✧ KEEP YOUR WONDER ✧</span>
      </footer>

      {/* CHI TIẾT NỘI DUNG */}
      {selected && (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <div className="detail-modal" onClick={(e) => e.stopPropagation()}>
            <button className="close-button" onClick={() => setSelected(null)}>
              <X size={18} />
            </button>

            <div className={`detail-art ${selected.color}`}>
              <span>{selected.icon}</span>
              <small>✧ A LITTLE PIECE OF YOUR UNIVERSE ✧</small>
            </div>

            <div className="detail-body">
              <div className="card-meta">
                <span className="category-tag">{selected.category}</span>
                <span className="status-dot">
                  <i />{selected.status}
                </span>
              </div>

              <h2>{selected.name}</h2>
              <div className="entry-tags">
                {selected.tags.map((tag) => <span key={tag}>#{tag}</span>)}
              </div>
              <p>{selected.description || "Chưa có mô tả cho mục này."}</p>

              <div className="detail-actions">
                <button
                  className="modal-action"
                  onClick={() => openEdit(selected)}
                >
                  <Pencil size={15} /> Chỉnh sửa
                </button>
                <button
                  className="delete-action"
                  onClick={() => deleteEntry(selected.id)}
                >
                  <Trash2 size={15} /> Xóa mục
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* FORM THÊM VÀ CHỈNH SỬA */}
      {showForm && (
        <div className="modal-backdrop" onClick={closeForm}>
          <form
            className="add-modal"
            onSubmit={saveEntry}
            onClick={(e) => e.stopPropagation()}
          >
            <button type="button" className="close-button" onClick={closeForm}>
              <X size={18} />
            </button>

            <div className="section-kicker">
              <WandSparkles size={14} />
              {editingId !== null ? "EDIT YOUR STAR" : "ADD A NEW STAR"}
            </div>

            <h2>{editingId !== null ? "Chỉnh sửa nội dung" : "Thêm một vì sao mới"}</h2>
            <p className="form-intro">
              Lưu giữ thêm một điều bạn yêu thích vào ngân hà nhé.
            </p>

            <label>
              Tên nội dung
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Tên mục bạn muốn lưu..."
              />
            </label>

            <div className="form-two">
              <label>
                Danh mục chính
                <select
                  value={form.category}
                  onChange={(e) =>
                    setForm({ ...form, category: e.target.value, tags: [] })
                  }
                >
                  {categories.map((c) => <option key={c}>{c}</option>)}
                </select>
              </label>

              <label>
                Trạng thái
                <select
                  value={form.status}
                  onChange={(e) =>
                    setForm({ ...form, status: e.target.value as Status })
                  }
                >
                  {statuses.map((s) => <option key={s}>{s}</option>)}
                </select>
              </label>
            </div>

            <div className="tag-editor">
              <label>Thể loại chi tiết (có thể chọn nhiều)</label>

              <div className="tag-options">
                {(defaultTags[form.category] || []).map((tag) => (
                  <button
                    type="button"
                    key={tag}
                    className={`tag-choice ${form.tags.includes(tag) ? "chosen" : ""}`}
                    onClick={() => toggleTag(tag)}
                  >
                    {form.tags.includes(tag) && <Check size={13} />}
                    {tag}
                  </button>
                ))}

                {(customTags[form.category] || []).map((tag) => (
                  <button
                    type="button"
                    key={tag}
                    className={`tag-choice ${form.tags.includes(tag) ? "chosen" : ""}`}
                    onClick={() => toggleTag(tag)}
                  >
                    {form.tags.includes(tag) && <Check size={13} />}
                    {tag}
                  </button>
                ))}
              </div>

              <div className="new-tag-row">
                <input
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  placeholder="Tự thêm thể loại mới..."
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addCustomTag();
                    }
                  }}
                />
                <button type="button" onClick={addCustomTag}>
                  <Plus size={15} /> Thêm
                </button>
              </div>

              <small>
                Bạn có thể chọn nhiều thể loại cho cùng một nội dung.
              </small>
            </div>

            <label>
              Mô tả / Ghi chú
              <textarea
                rows={3}
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                placeholder="Viết vài dòng về mục này..."
              />
            </label>

            <button className="submit-button" type="submit">
              <Plus size={17} />
              {editingId !== null ? "Lưu thay đổi" : "Thêm vào thư viện"}
            </button>
          </form>
        </div>
      )}
    </main>
  );
}
