(function () {
  window.mountNewsManager = function (containerId) {
    const root = document.getElementById(containerId);
    if (!root) return;

    let articles = [];
    let editingSlug = null;

    function slugify(str) {
      return String(str || "")
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "") || `article-${Date.now()}`;
    }

    async function load() {
      const res = await fetch("/api/articles");
      articles = res.ok ? await res.json() : [];
      render();
    }

    async function saveAll() {
      const res = await fetch("/api/articles", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(articles)
      });
      if (!res.ok) {
        alert("Failed to save articles. Please ensure you are signed in.");
        return false;
      }
      articles = await res.json();
      render();
      return true;
    }

    function openForm(slug = null) {
      editingSlug = slug;
      const item = slug ? articles.find(a => a.slug === slug) : null;
      const formWrap = root.querySelector("#nm-form-wrap");
      formWrap.hidden = false;

      const sec0 = (item && item.sections && item.sections[0]) || {
        heading: { en: "", am: "" },
        paragraphs: { en: [""], am: [""] }
      };

      formWrap.innerHTML = `
        <div style="background:#f9fafb;border:1px solid #dce4df;border-radius:10px;padding:1.5rem;margin-bottom:1.5rem;">
          <h4 style="margin:0 0 1rem;">${item ? "Edit Article" : "Create New Article"}</h4>
          <form id="nm-form" style="display:grid;gap:.85rem;">
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:.75rem;">
              <label style="display:grid;gap:.25rem;font-size:.82rem;font-weight:700;">Title (EN)
                <input name="titleEn" required value="${(item?.title?.en || "").replace(/"/g, "&quot;")}" style="padding:.55rem;border:1px solid #cbd5e1;border-radius:6px;">
              </label>
              <label style="display:grid;gap:.25rem;font-size:.82rem;font-weight:700;">Title (Amharic)
                <input name="titleAm" value="${(item?.title?.am || "").replace(/"/g, "&quot;")}" style="padding:.55rem;border:1px solid #cbd5e1;border-radius:6px;">
              </label>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr 1fr 1fr;gap:.75rem;">
              <label style="display:grid;gap:.25rem;font-size:.82rem;font-weight:700;">Slug
                <input name="slug" value="${item?.slug || ""}" placeholder="auto-from-title" style="padding:.55rem;border:1px solid #cbd5e1;border-radius:6px;">
              </label>
              <label style="display:grid;gap:.25rem;font-size:.82rem;font-weight:700;">Category (EN)
                <input name="catEn" value="${item?.category?.en || "Field Update"}" style="padding:.55rem;border:1px solid #cbd5e1;border-radius:6px;">
              </label>
              <label style="display:grid;gap:.25rem;font-size:.82rem;font-weight:700;">Category (AM)
                <input name="catAm" value="${item?.category?.am || "የመስክ ዜና"}" style="padding:.55rem;border:1px solid #cbd5e1;border-radius:6px;">
              </label>
              <label style="display:grid;gap:.25rem;font-size:.82rem;font-weight:700;">Date (EN)
                <input name="dateEn" value="${item?.date?.en || "December 26, 2026"}" style="padding:.55rem;border:1px solid #cbd5e1;border-radius:6px;">
              </label>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:.75rem;">
              <label style="display:grid;gap:.25rem;font-size:.82rem;font-weight:700;">Placement
                <select name="placement" style="padding:.55rem;border:1px solid #cbd5e1;border-radius:6px;">
                  <option value="hero"${item?.placement === "hero" ? " selected" : ""}>Hero Feature</option>
                  <option value="feature"${!item || item?.placement === "feature" ? " selected" : ""}>Feature Card</option>
                  <option value="compact"${item?.placement === "compact" ? " selected" : ""}>Compact Card</option>
                  <option value="press"${item?.placement === "press" ? " selected" : ""}>Press Release</option>
                </select>
              </label>
              <label style="display:grid;gap:.25rem;font-size:.82rem;font-weight:700;">Status
                <select name="status" style="padding:.55rem;border:1px solid #cbd5e1;border-radius:6px;">
                  <option value="published"${!item || item?.status === "published" ? " selected" : ""}>Published</option>
                  <option value="draft"${item?.status === "draft" ? " selected" : ""}>Draft</option>
                </select>
              </label>
              <label style="display:flex;align-items:center;gap:.45rem;font-size:.85rem;font-weight:700;padding-top:1.35rem;">
                <input type="checkbox" name="isPressRelease"${item?.isPressRelease ? " checked" : ""}> Press Release
              </label>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:.75rem;">
              <label style="display:grid;gap:.25rem;font-size:.82rem;font-weight:700;">Cover Image Path
                <input name="coverImage" value="${item?.coverImage || "assets/img/projects/global-action-week-gaw-1.jpg"}" style="padding:.55rem;border:1px solid #cbd5e1;border-radius:6px;">
              </label>
              <label style="display:grid;gap:.25rem;font-size:.82rem;font-weight:700;">Body Gallery Image Path
                <input name="galleryImage" value="${item?.galleryImage || "assets/img/projects/asgefen-students-yard.jpg"}" style="padding:.55rem;border:1px solid #cbd5e1;border-radius:6px;">
              </label>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:.75rem;">
              <label style="display:grid;gap:.25rem;font-size:.82rem;font-weight:700;">Photo Caption (EN)
                <input name="capEn" value="${(item?.galleryCaption?.en || "").replace(/"/g, "&quot;")}" style="padding:.55rem;border:1px solid #cbd5e1;border-radius:6px;">
              </label>
              <label style="display:grid;gap:.25rem;font-size:.82rem;font-weight:700;">Photo Credit (EN)
                <input name="credEn" value="${(item?.galleryCredit?.en || "Photo: VWDO").replace(/"/g, "&quot;")}" style="padding:.55rem;border:1px solid #cbd5e1;border-radius:6px;">
              </label>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:.75rem;">
              <label style="display:grid;gap:.25rem;font-size:.82rem;font-weight:700;">Excerpt (EN)
                <textarea name="excerptEn" rows="2" style="padding:.55rem;border:1px solid #cbd5e1;border-radius:6px;">${item?.excerpt?.en || ""}</textarea>
              </label>
              <label style="display:grid;gap:.25rem;font-size:.82rem;font-weight:700;">Excerpt (Amharic)
                <textarea name="excerptAm" rows="2" style="padding:.55rem;border:1px solid #cbd5e1;border-radius:6px;">${item?.excerpt?.am || ""}</textarea>
              </label>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:.75rem;">
              <label style="display:grid;gap:.25rem;font-size:.82rem;font-weight:700;">Section Subheading (EN)
                <input name="secHeadEn" value="${(sec0.heading?.en || "").replace(/"/g, "&quot;")}" style="padding:.55rem;border:1px solid #cbd5e1;border-radius:6px;">
              </label>
              <label style="display:grid;gap:.25rem;font-size:.82rem;font-weight:700;">Section Subheading (Amharic)
                <input name="secHeadAm" value="${(sec0.heading?.am || "").replace(/"/g, "&quot;")}" style="padding:.55rem;border:1px solid #cbd5e1;border-radius:6px;">
              </label>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:.75rem;">
              <label style="display:grid;gap:.25rem;font-size:.82rem;font-weight:700;">Article Body Paragraphs (EN, separate by blank line)
                <textarea name="bodyEn" rows="4" style="padding:.55rem;border:1px solid #cbd5e1;border-radius:6px;">${(sec0.paragraphs?.en || []).join("\n\n")}</textarea>
              </label>
              <label style="display:grid;gap:.25rem;font-size:.82rem;font-weight:700;">Article Body Paragraphs (Amharic)
                <textarea name="bodyAm" rows="4" style="padding:.55rem;border:1px solid #cbd5e1;border-radius:6px;">${(sec0.paragraphs?.am || []).join("\n\n")}</textarea>
              </label>
            </div>
            <div style="display:flex;gap:.75rem;">
              <button type="submit" style="background:#145924;color:#fff;border:0;padding:.6rem 1.25rem;border-radius:6px;font-weight:700;cursor:pointer;">Save Article</button>
              <button type="button" id="nm-cancel" style="background:#e5e7eb;color:#111;border:0;padding:.6rem 1.25rem;border-radius:6px;font-weight:700;cursor:pointer;">Cancel</button>
            </div>
          </form>
        </div>`;

      formWrap.querySelector("#nm-cancel").onclick = () => { formWrap.hidden = true; editingSlug = null; };
      formWrap.querySelector("#nm-form").onsubmit = async e => {
        e.preventDefault();
        const f = e.target;
        const newSlug = slugify(f.slug.value || f.titleEn.value);
        const record = {
          slug: newSlug,
          placement: f.placement.value,
          isPressRelease: f.isPressRelease.checked,
          status: f.status.value,
          category: { en: f.catEn.value.trim(), am: f.catAm.value.trim() || f.catEn.value.trim() },
          date: { en: f.dateEn.value.trim(), am: item?.date?.am || f.dateEn.value.trim() },
          title: { en: f.titleEn.value.trim(), am: f.titleAm.value.trim() || f.titleEn.value.trim() },
          excerpt: { en: f.excerptEn.value.trim(), am: f.excerptAm.value.trim() || f.excerptEn.value.trim() },
          coverImage: f.coverImage.value.trim(),
          galleryImage: f.galleryImage.value.trim(),
          galleryCaption: { en: f.capEn.value.trim(), am: item?.galleryCaption?.am || f.capEn.value.trim() },
          galleryCredit: { en: f.credEn.value.trim(), am: item?.galleryCredit?.am || f.credEn.value.trim() },
          sections: [
            {
              heading: { en: f.secHeadEn.value.trim(), am: f.secHeadAm.value.trim() || f.secHeadEn.value.trim() },
              paragraphs: {
                en: f.bodyEn.value.split(/\n\s*\n/).map(s => s.trim()).filter(Boolean),
                am: f.bodyAm.value.split(/\n\s*\n/).map(s => s.trim()).filter(Boolean)
              }
            }
          ]
        };

        if (editingSlug) {
          const idx = articles.findIndex(a => a.slug === editingSlug);
          if (idx >= 0) articles[idx] = { ...articles[idx], ...record };
        } else {
          articles.unshift(record);
        }
        if (await saveAll()) {
          formWrap.hidden = true;
          editingSlug = null;
        }
      };
    }

    function render() {
      root.innerHTML = `
        <div style="background:#fff;border:1px solid #e2e8e5;border-radius:12px;overflow:hidden;">
          <div style="padding:1.25rem 1.5rem;border-bottom:1px solid #e2e8e5;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:1rem;">
            <div>
              <h3 style="margin:0;font-size:1.1rem;">News &amp; Press Releases Manager (${articles.length})</h3>
              <span style="font-size:.82rem;color:#6b7280;">Changes sync immediately to /news.html and /news/:slug</span>
            </div>
            <button type="button" id="nm-add" style="background:#29A84A;color:#fff;border:0;padding:.55rem 1rem;border-radius:6px;font-weight:700;cursor:pointer;">+ New Article</button>
          </div>
          <div style="padding:1.25rem 1.5rem;">
            <div id="nm-form-wrap" hidden></div>
            <table style="width:100%;border-collapse:collapse;font-size:.88rem;">
              <thead>
                <tr style="background:#f8faf9;text-align:left;border-bottom:1px solid #e2e8e5;">
                  <th style="padding:.65rem;">Title</th>
                  <th style="padding:.65rem;">Type</th>
                  <th style="padding:.65rem;">Status</th>
                  <th style="padding:.65rem;">Order</th>
                  <th style="padding:.65rem;">Actions</th>
                </tr>
              </thead>
              <tbody>
                ${articles.map((a, idx) => `
                  <tr style="border-bottom:1px solid #e5e7eb;">
                    <td style="padding:.65rem;">
                      <strong>${a.title.en}</strong><br>
                      <a href="/news/${a.slug}" target="_blank" style="font-size:.76rem;color:#145924;">/news/${a.slug} ↗</a>
                    </td>
                    <td style="padding:.65rem;">${a.isPressRelease ? "Press Release" : a.placement}</td>
                    <td style="padding:.65rem;">
                      <button type="button" data-toggle="${a.slug}" style="border:0;padding:.25rem .6rem;border-radius:999px;font-size:.75rem;font-weight:700;cursor:pointer;background:${a.status === "published" ? "#dcfce7" : "#fef3c7"};color:${a.status === "published" ? "#145924" : "#92400e"};">
                        ${a.status}
                      </button>
                    </td>
                    <td style="padding:.65rem;white-space:nowrap;">
                      <div class="admin-icon-actions">
                        <button type="button" class="btn-icon-only" data-up="${idx}" ${idx === 0 ? "disabled" : ""} title="Move Up" aria-label="Move Up">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="18 15 12 9 6 15"/></svg>
                        </button>
                        <button type="button" class="btn-icon-only" data-down="${idx}" ${idx === articles.length - 1 ? "disabled" : ""} title="Move Down" aria-label="Move Down">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
                        </button>
                      </div>
                    </td>
                    <td style="padding:.65rem;white-space:nowrap;">
                      <div class="admin-icon-actions">
                        <button type="button" class="btn-icon-only" data-edit="${a.slug}" title="Edit Article" aria-label="Edit Article">
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
                        </button>
                        <button type="button" class="btn-icon-only" data-del="${a.slug}" title="Delete Article" aria-label="Delete Article" style="color:#b91c1c;">
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>`;

      root.querySelector("#nm-add").onclick = () => openForm(null);
      root.querySelectorAll("[data-edit]").forEach(b => b.onclick = () => openForm(b.dataset.edit));
      root.querySelectorAll("[data-toggle]").forEach(b => b.onclick = async () => {
        const item = articles.find(a => a.slug === b.dataset.toggle);
        if (item) {
          item.status = item.status === "published" ? "draft" : "published";
          await saveAll();
        }
      });
      root.querySelectorAll("[data-up]").forEach(b => b.onclick = async () => {
        const i = Number(b.dataset.up);
        if (i > 0) {
          [articles[i - 1], articles[i]] = [articles[i], articles[i - 1]];
          await saveAll();
        }
      });
      root.querySelectorAll("[data-down]").forEach(b => b.onclick = async () => {
        const i = Number(b.dataset.down);
        if (i < articles.length - 1) {
          [articles[i + 1], articles[i]] = [articles[i], articles[i + 1]];
          await saveAll();
        }
      });
      root.querySelectorAll("[data-del]").forEach(b => b.onclick = async () => {
        if (!confirm("Delete this article?")) return;
        articles = articles.filter(a => a.slug !== b.dataset.del);
        await saveAll();
      });
    }

    load();
  };
})();
