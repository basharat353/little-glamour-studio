/* =========================================================================
   LITTLE GLAMOUR STUDIO — LOCAL ADMIN (admin.html only)
   Saves test dresses in this browser's localStorage and generates code
   for dresses.js so you can publish them permanently.
   ========================================================================= */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var L = window.LGS;
    if (!L) return;

    var MAX_SIDE = 1000;      // resize photos so they fit in browser storage
    var QUALITY = 0.82;       // JPEG quality
    var STORAGE_LIMIT = 5 * 1024 * 1024;

    function $(id) { return document.getElementById(id); }
    var form = $("dress-form"), photo = $("photo"), preview = $("preview"), dropText = $("drop-text"),
      dropzone = $("dropzone"), status = $("admin-status"), editIdEl = $("edit-id");
    var pending = null; // { dataUrl, width, height }

    // ---------- Category dropdown ----------
    $("category").innerHTML = '<option value="">— Select category —</option>' +
      CATEGORIES.map(function (c) { return '<option value="' + L.esc(c.slug) + '">' + L.esc(c.name) + "</option>"; }).join("");

    function show(msg, ok) {
      status.textContent = msg;
      status.className = "form-status show " + (ok ? "ok" : "err");
    }

    // ---------- Image resize ----------
    function processFile(file) {
      if (!file) return;
      if (!/^image\//.test(file.type)) { show("Please choose an image file (JPG, PNG or WebP).", false); return; }
      var reader = new FileReader();
      reader.onload = function () {
        var img = new Image();
        img.onload = function () {
          var scale = Math.min(1, MAX_SIDE / Math.max(img.width, img.height));
          var w = Math.round(img.width * scale), h = Math.round(img.height * scale);
          var canvas = document.createElement("canvas");
          canvas.width = w; canvas.height = h;
          var ctx = canvas.getContext("2d");
          ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, w, h); // white background for transparent PNGs
          ctx.drawImage(img, 0, 0, w, h);
          pending = { dataUrl: canvas.toDataURL("image/jpeg", QUALITY), width: w, height: h };
          preview.src = pending.dataUrl;
          preview.classList.remove("hidden");
          dropText.innerHTML = "✅ Photo ready (" + w + "×" + h + "). <small>Click to change.</small>";
        };
        img.onerror = function () { show("Could not read this image. Try another file.", false); };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    }

    photo.addEventListener("change", function () { processFile(photo.files[0]); });
    ["dragenter", "dragover"].forEach(function (ev) {
      dropzone.addEventListener(ev, function (e) { e.preventDefault(); dropzone.classList.add("drag"); });
    });
    ["dragleave", "drop"].forEach(function (ev) {
      dropzone.addEventListener(ev, function (e) { e.preventDefault(); dropzone.classList.remove("drag"); });
    });
    dropzone.addEventListener("drop", function (e) {
      if (e.dataTransfer && e.dataTransfer.files[0]) processFile(e.dataTransfer.files[0]);
    });

    // ---------- Helpers ----------
    function uniqueId(base, ignoreId) {
      var ids = L.getAllDresses().map(function (d) { return d.id; }).filter(function (id) { return id !== ignoreId; });
      var id = base || "dress", n = 2;
      while (ids.indexOf(id) !== -1) { id = base + "-" + n; n++; }
      return id;
    }

    function today() { return new Date().toISOString().slice(0, 10); }

    function resetForm() {
      form.reset();
      editIdEl.value = "";
      pending = null;
      preview.classList.add("hidden");
      preview.removeAttribute("src");
      dropText.innerHTML = "📷 <strong>Click to choose a photo</strong><br><small>or drag &amp; drop (JPG, PNG, WebP)</small>";
      $("form-heading").textContent = "Add a New Dress";
      $("save-btn").textContent = "Save Dress";
      $("cancel-edit").classList.add("hidden");
    }

    // ---------- Save (add or edit) ----------
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var title = $("title").value.trim(), category = $("category").value, color = $("color").value.trim(),
        description = $("description").value.trim(), alt = $("alt").value.trim(), featured = $("featured").checked;
      var editId = editIdEl.value;
      var list = L.getLocalDresses();
      var existing = null, idx = -1;
      for (var i = 0; i < list.length; i++) if (list[i].id === editId) { existing = list[i]; idx = i; }

      if (!title || !category || !color || !description) { show("Please fill in title, category, colour and description.", false); return; }
      if (!pending && !existing) { show("Please choose a dress photo.", false); return; }

      var id = existing && L.slugify(title) === L.slugify(existing.title) ? existing.id : uniqueId(L.slugify(title), editId);
      var dress = {
        id: id,
        title: title,
        category: category,
        color: color,
        image: pending ? pending.dataUrl : existing.image,
        width: pending ? pending.width : existing.width,
        height: pending ? pending.height : existing.height,
        alt: alt || (title + " – " + color + " " + L.catName(category).toLowerCase() + " for girls"),
        description: description,
        featured: featured,
        date: existing ? existing.date : today()
      };

      if (idx >= 0) list[idx] = dress; else list.unshift(dress);
      try {
        L.saveLocalDresses(list);
      } catch (err) {
        show("Browser storage is full. Publish some dresses permanently (see below), then delete them here to free space.", false);
        return;
      }
      show(existing ? "Dress updated!" : "Dress saved! Open the Gallery to see it.", true);
      L.toast(existing ? "Dress updated" : "Dress saved");
      resetForm();
      renderAll();
    });

    $("cancel-edit").addEventListener("click", function () { resetForm(); status.className = "form-status"; });

    // ---------- Lists ----------
    function itemHTML(d, local) {
      return '<div class="admin-item">' +
        '<img src="' + L.esc(d.image) + '" alt="' + L.esc(d.alt || d.title) + '" loading="lazy">' +
        "<div>" +
          "<h3>" + L.esc(d.title) + "</h3>" +
          '<div class="meta">' + L.esc(L.catName(d.category)) + " · " + L.esc(d.color) + (d.featured ? " · ★ Featured" : "") + (d.placeholder ? " · Placeholder" : "") + "</div>" +
          '<div class="admin-actions">' +
            '<a class="btn btn-sm btn-outline" href="dress.html?id=' + encodeURIComponent(d.id) + '" target="_blank" rel="noopener">View</a>' +
            (local
              ? '<button type="button" class="btn btn-sm btn-outline" data-act="edit" data-id="' + L.esc(d.id) + '">Edit</button>' +
                '<button type="button" class="btn btn-sm btn-outline" data-act="download" data-id="' + L.esc(d.id) + '">Download Photo</button>' +
                '<button type="button" class="btn btn-sm btn-danger" data-act="delete" data-id="' + L.esc(d.id) + '">Delete</button>'
              : "") +
          "</div>" +
        "</div></div>";
    }

    function codeFor(d) {
      var q = JSON.stringify;
      return "  {\n" +
        "    id: " + q(d.id) + ",\n" +
        "    title: " + q(d.title) + ",\n" +
        "    category: " + q(d.category) + ",\n" +
        "    color: " + q(d.color) + ",\n" +
        "    image: " + q("images/dresses/" + d.id + ".jpg") + ",\n" +
        "    width: " + (d.width || 600) + ", height: " + (d.height || 800) + ",\n" +
        "    alt: " + q(d.alt) + ",\n" +
        "    description: " + q(d.description) + ",\n" +
        "    featured: " + (d.featured ? "true" : "false") + ",\n" +
        "    date: " + q(d.date) + "\n" +
        "  },";
    }

    function renderAll() {
      var local = L.getLocalDresses();
      $("local-count").textContent = local.length;
      $("local-list").innerHTML = local.length
        ? local.map(function (d) { return itemHTML(d, true); }).join("")
        : '<p style="color:var(--muted);margin:0">No test dresses yet. Use the form to add your first dress.</p>';

      var builtIn = typeof DRESSES !== "undefined" ? DRESSES : [];
      $("builtin-count").textContent = builtIn.length;
      $("builtin-list").innerHTML = builtIn.map(function (d) { return itemHTML(d, false); }).join("");

      $("code-out").value = local.map(codeFor).join("\n");
      var base = SITE.url.replace(/\/$/, "");
      $("sitemap-out").value = local.map(function (d) {
        return "  <url>\n    <loc>" + base + "/dress.html?id=" + d.id + "</loc>\n" +
          "    <image:image><image:loc>" + base + "/images/dresses/" + d.id + ".jpg</image:loc></image:image>\n  </url>";
      }).join("\n");

      var used = (localStorage.getItem(L.LOCAL_KEY) || "").length * 2; // UTF-16 ≈ 2 bytes per char
      $("storage-text").textContent = (used / 1024 / 1024).toFixed(2) + " MB";
      $("storage-bar").style.width = Math.min(100, (used / STORAGE_LIMIT) * 100) + "%";
    }

    function download(dataUrl, filename) {
      var a = document.createElement("a");
      a.href = dataUrl; a.download = filename;
      document.body.appendChild(a); a.click(); a.remove();
    }

    function findLocal(id) {
      var list = L.getLocalDresses();
      for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
      return null;
    }

    $("local-list").addEventListener("click", function (e) {
      var btn = e.target.closest("[data-act]");
      if (!btn) return;
      var id = btn.getAttribute("data-id"), d = findLocal(id);
      if (!d) return;
      var act = btn.getAttribute("data-act");

      if (act === "delete") {
        if (!window.confirm('Delete "' + d.title + '" from this browser?')) return;
        L.saveLocalDresses(L.getLocalDresses().filter(function (x) { return x.id !== id; }));
        if (editIdEl.value === id) resetForm();
        L.toast("Dress deleted");
        renderAll();
      }
      if (act === "edit") {
        editIdEl.value = d.id;
        $("title").value = d.title;
        $("category").value = d.category;
        $("color").value = d.color;
        $("alt").value = d.alt || "";
        $("description").value = d.description || "";
        $("featured").checked = !!d.featured;
        pending = null;
        preview.src = d.image; preview.classList.remove("hidden");
        dropText.innerHTML = "Current photo. <small>Click to replace (optional).</small>";
        $("form-heading").textContent = "Edit Dress";
        $("save-btn").textContent = "Update Dress";
        $("cancel-edit").classList.remove("hidden");
        status.className = "form-status";
        form.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      if (act === "download") download(d.image, d.id + ".jpg");
    });

    // ---------- Publish helpers ----------
    function copyText(text, okMsg) {
      if (!text) { L.toast("Nothing to copy yet — add a test dress first."); return; }
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(function () { L.toast(okMsg); }, fallback);
      } else fallback();
      function fallback() {
        var ta = document.createElement("textarea");
        ta.value = text; document.body.appendChild(ta); ta.select();
        try { document.execCommand("copy"); L.toast(okMsg); } catch (e) { L.toast("Please select the text and copy it manually."); }
        ta.remove();
      }
    }

    $("copy-code").addEventListener("click", function () { copyText($("code-out").value, "Code copied! Paste it into dresses.js"); });
    $("copy-sitemap").addEventListener("click", function () { copyText($("sitemap-out").value, "Sitemap lines copied!"); });
    $("download-all").addEventListener("click", function () {
      var list = L.getLocalDresses();
      if (!list.length) { L.toast("No test dresses to download yet."); return; }
      list.forEach(function (d, i) { setTimeout(function () { download(d.image, d.id + ".jpg"); }, i * 400); });
      L.toast("Downloading " + list.length + " photo(s)… allow multiple downloads if your browser asks.");
    });

    // ---------- Backup / restore / clear ----------
    $("backup-btn").addEventListener("click", function () {
      var data = JSON.stringify(L.getLocalDresses());
      var blob = new Blob([data], { type: "application/json" });
      var url = URL.createObjectURL(blob);
      download(url, "little-glamour-backup-" + today() + ".json");
      setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
    });

    $("import-file").addEventListener("change", function () {
      var file = this.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        try {
          var data = JSON.parse(reader.result);
          if (!Array.isArray(data)) throw new Error("bad");
          var current = L.getLocalDresses();
          var ids = current.map(function (d) { return d.id; });
          data.forEach(function (d) { if (d && d.id && ids.indexOf(d.id) === -1) current.push(d); });
          L.saveLocalDresses(current);
          L.toast("Backup restored");
          renderAll();
        } catch (err) {
          L.toast("Could not restore: invalid backup file or storage full.");
        }
      };
      reader.readAsText(file);
      this.value = "";
    });

    $("clear-all").addEventListener("click", function () {
      if (!L.getLocalDresses().length) { L.toast("There are no test dresses to delete."); return; }
      if (!window.confirm("Delete ALL test dresses from this browser? (Published dresses in dresses.js are not affected.)")) return;
      L.saveLocalDresses([]);
      resetForm();
      renderAll();
      L.toast("All test dresses deleted");
    });

    renderAll();
  });
})();
