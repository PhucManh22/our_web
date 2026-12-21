// Browser-only presentation. All API requests and private media stay in app.js.
const $ = (id) => document.getElementById(id);
const one = (selector) => document.querySelector(selector);
const paths = {
  heart: 'M12 21 3 12C-3 5 7-1 12 6 17-1 27 5 21 12Z',
  home: 'M3 10 12 2l9 8v11h-6v-7H9v7H3Z',
  date: 'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM7 3v4m10-4v4M3 10h18m-12 5 3 3 3-3',
  map: 'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3ZM9 3v15m6-12v15',
  album: 'M3 4h18v16H3ZM3 17l6-6 5 5 3-3 4 4M16 8h.1',
  mail: 'M2 5h20v14H2ZM2 6l10 8L22 6',
  lock: 'M5 10h14v11H5ZM8 10V7a4 4 0 0 1 8 0v3m-4 5v2',
  eye: 'M2 12Q12-3 22 12 12 27 2 12Zm7 0a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
  arrow: 'M3 12h18m-7-7 7 7-7 7',
  leave: 'M10 4H3v16h7m-1-8h12m-5-5 5 5-5 5',
  filter: 'M3 7h4m4 0h10M3 17h10m4 0h4M7 5h4v4H7zm6 10h4v4h-4z',
  zoom: 'M16 16l6 6M2 10a8 8 0 1 0 16 0 8 8 0 1 0-16 0M6 10h8m-4-4v8',
  expand: 'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
  grid: 'M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z',
  cube: 'M12 2 2 7v10l10 5 10-5V7ZM2 7l10 5 10-5m-10 5v10',
  search: 'M16 16l6 6M2 10a8 8 0 1 0 16 0 8 8 0 1 0-16 0',
};
function icon(name) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  const path = document.createElementNS(svg.namespaceURI, 'path');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  svg.classList.add('line-icon');
  path.setAttribute('d', paths[name]);
  svg.append(path);
  return svg;
}
function el(tag, cls, text = '') {
  const item = document.createElement(tag);
  item.className = cls;
  item.textContent = text;
  return item;
}
function button(name, label, action, cls = 'tool') {
  const b = el('button', cls);
  b.type = 'button';
  if (cls === 'tool') b.setAttribute('aria-label', label);
  if (name) b.append(icon(name));
  if (cls !== 'tool') b.append(label);
  b.onclick = action;
  return b;
}
function cover(id, setMedia) {
  const img = new Image();
  img.alt = '';
  img.loading = 'lazy';
  img.decoding = 'async';
  setMedia(img, 'thumb/' + id + '.webp');
  return img;
}

function login() {
  const form = $('loginForm'),
    pass = $('loginPass');
  form.autocomplete = 'on';
  pass.autocomplete = 'current-password';
  pass.name = 'password';
  pass.placeholder = 'Nhập mật khẩu';
  pass.setAttribute('aria-describedby', 'loginError');
  const mark = el('div', 'seal');
  mark.append(icon('heart'), icon('heart'));
  form.prepend(mark, el('p', 'kicker', 'Our Story'));
  const label = el('div', 'password-wrap');
  pass.before(label);
  const toggle = button('eye', 'Hiện mật khẩu', () => {
    const visible = pass.type === 'password';
    pass.type = visible ? 'text' : 'password';
    toggle.setAttribute('aria-label', visible ? 'Ẩn mật khẩu' : 'Hiện mật khẩu');
    toggle.classList.toggle('visible', visible);
  });
  label.append(icon('lock'), pass, toggle);
  label.after($('loginError'));
  $('loginBtn').replaceChildren('Mở trang ký ức', icon('arrow'));
  const note = el('p', 'private-note', 'Chỉ dành cho hai chúng mình');
  note.prepend(icon('heart'));
  form.append(note);
}

function navigation(startDate) {
  one('.brand-heart').replaceChildren(icon('heart'));
  one('.brand small').textContent = 'Our Story';
  document.querySelectorAll('nav a').forEach((a, i) => {
    a.firstElementChild.replaceChildren(icon(['home', 'date', 'map', 'album', 'mail'][i]));
    a.append(el('span', 'compact', ['Trang chủ', 'Sự kiện', 'Bản đồ', 'Album', 'Thư nhỏ'][i]));
  });
  const skip = el('a', 'skip', 'Đến nội dung');
  skip.href = '#top';
  document.body.prepend(skip);
  const nav = one('nav');
  const settings = el('dialog', 'question');
  settings.setAttribute('aria-label', 'Cài đặt');
  settings.append(
    el('h2', '', 'Cài đặt'),
    button(
      'lock',
      'Đổi mật khẩu',
      () => {
        settings.close();
        $('changePwBtn').click();
      },
      'nav-action',
    ),
    button('leave', 'Đăng xuất', () => $('logoutBtn').click(), 'nav-action'),
    button(null, 'Đóng', () => settings.close(), 'btn'),
  );
  document.body.append(settings);
  const settingsBtn = $('appSettingsBtn');
  settingsBtn.replaceChildren(icon('filter'));
  settingsBtn.onclick = () => settings.showModal();
  nav.append(
    button('lock', 'Đổi mật khẩu', () => $('changePwBtn').click(), 'nav-action'),
    button('leave', 'Đăng xuất', () => $('logoutBtn').click(), 'nav-action'),
  );
  one('.hero-heading').textContent = 'Chúng mình';
  one('.hero-intro').textContent = 'đã bên nhau';
  one('.hero-copy').prepend(
    el('p', 'kicker', 'Our Story   /   ' + startDate.slice(0, 10).split('-').reverse().join(' · ')),
  );
  one('.scroll-hint').href = '#timeline';
  one('.scroll-hint').setAttribute('aria-label', 'Xem những ngày đặc biệt');
  $('timelineTitle').textContent = 'Những ngày đặc biệt';
  one('#timeline .muted').textContent = 'Mỗi cột mốc, một trang trong câu chuyện của mình.';
  ['timeline', 'mapSection', 'photos', 'notes'].forEach((id, i) => {
    const heading = $(id).querySelector('h2');
    const eyebrow = $(id).querySelector('.memory-eyebrow') || el('p', 'memory-eyebrow');
    heading.before(eyebrow);
    eyebrow.textContent = [
      '01   /   Dòng thời gian',
      '02   /   Hành trình',
      '03   /   Khoảnh khắc',
      '04   /   Lời yêu',
    ][i];
  });
  one('#notes .section-head').append($('addLetter'));
  one('.letter-visual').remove();
  $('addAlbum').textContent = '＋ Tạo album';
  $('assetFile').setAttribute('aria-label', 'Chọn tệp đính kèm');
  $('linkedUpload').setAttribute('aria-label', 'Tải ảnh để liên kết');
}

function filters() {
  const bar = $('albumFilters');
  const search = bar.firstElementChild;
  search.firstChild.remove();
  search.prepend(icon('search'));
  const narrow = matchMedia('(max-width: 620px)');
  const hint = () => {
    $('photoSearch').placeholder = narrow.matches ? 'Tìm album' : 'Tìm album, địa điểm, chú thích…';
  };
  narrow.addEventListener('change', hint);
  hint();
  $('photoSearch').setAttribute('aria-label', 'Tìm album, địa điểm, chú thích');
  const dialog = el('dialog', 'filters');
  dialog.setAttribute('aria-label', 'Lọc album');
  const fields = el('div', 'library-filters');
  const open = button(
    'filter',
    'Bộ lọc',
    () => {
      dialog.showModal();
      const rect = open.getBoundingClientRect();
      dialog.style.setProperty('--x', Math.max(8, rect.right - dialog.offsetWidth) + 'px');
      dialog.style.setProperty(
        '--y',
        Math.max(8, Math.min(rect.bottom + 8, innerHeight - dialog.offsetHeight - 8)) + 'px',
      );
    },
    'outline',
  );
  open.setAttribute('aria-haspopup', 'dialog');
  fields.append(...Array.from(bar.children).slice(1));
  const actions = el('div', 'row end');
  actions.append(
    button(
      null,
      'Đặt lại',
      () => {
        fields.querySelectorAll('select').forEach((s) => (s.value = ''));
        fields.querySelector('select').dispatchEvent(new Event('input', { bubbles: true }));
      },
      'link',
    ),
    button(null, 'Xem album', () => dialog.close(), 'btn'),
  );
  dialog.append(el('h2', '', 'Lọc album'), fields, actions);
  dialog.onclick = (e) => {
    const r = dialog.getBoundingClientRect();
    if (
      e.target === dialog &&
      (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
    )
      dialog.close();
  };
  bar.append(open);
  document.body.append(dialog);
  return () => {
    const count = Array.from(fields.querySelectorAll('select')).filter((s) => s.value).length;
    open.lastChild.textContent = count ? 'Bộ lọc (' + count + ')' : 'Bộ lọc';
  };
}
function gallery(handleFiles) {
  $('view3dBtn').replaceChildren(icon('cube'), 'Không gian 3D');
  $('viewGridBtn').replaceChildren(icon('grid'), 'Lưới ảnh');
  const tabs = one('.view-switcher');
  tabs.setAttribute('role', 'group');
  for (const b of tabs.children) b.removeAttribute('role');
  $('albumList').setAttribute('aria-busy', 'true');
  $('uploadTitle').setAttribute('role', 'status');
  const gallery = $('photos');
  $('uploadBtn').hidden = false;
  $('uploadBtn').title = 'Thêm vào thư viện ảnh';
  $('viewGridBtn').removeAttribute('aria-selected');
  $('view3dBtn').removeAttribute('aria-selected');
  gallery.ondragover = (e) => {
    if (e.dataTransfer.types.includes('Files')) {
      e.preventDefault();
      gallery.classList.add('dropping');
    }
  };
  gallery.ondragleave = (e) => {
    if (!gallery.contains(e.relatedTarget)) gallery.classList.remove('dropping');
  };
  gallery.ondrop = (e) => {
    e.preventDefault();
    gallery.classList.remove('dropping');
    if (!$('uploadBtn').disabled) handleFiles(e.dataTransfer.files);
  };
  const stage = el('div', 'zoom-stage'),
    img = $('lbImg');
  img.before(stage);
  stage.append(img);
  const zoom = button('zoom', 'Phóng to ảnh', () => toggle(!stage.classList.contains('enlarged')));
  function toggle(on) {
    stage.classList.toggle('enlarged', on);
    zoom.setAttribute('aria-pressed', String(on));
    zoom.setAttribute('aria-label', on ? 'Thu nhỏ ảnh' : 'Phóng to ảnh');
    if (on) {
      stage.scrollLeft = (stage.scrollWidth - stage.clientWidth) / 2;
      stage.scrollTop = (stage.scrollHeight - stage.clientHeight) / 2;
    }
  }
  img.ondblclick = zoom.onclick;
  $('lightbox').prepend(zoom);
  return () => toggle(false);
}

function mapControls(retry, resize) {
  const frame = el('div', 'atlas');
  const map = $('memoryMap');
  map.before(frame);
  const status = el('div', 'map-feedback');
  status.setAttribute('role', 'status');
  const expand = button('expand', 'Mở rộng bản đồ', () => full(!frame.classList.contains('expanded')));
  function full(on) {
    frame.classList.toggle('expanded', on);
    expand.setAttribute('aria-label', on ? 'Thu nhỏ bản đồ' : 'Mở rộng bản đồ');
    expand.setAttribute('aria-pressed', String(on));
    requestAnimationFrame(resize);
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && frame.classList.contains('expanded') && !one('dialog[open]')) full(false);
  });
  frame.append(map, expand, status);
  function loading() {
    status.hidden = false;
    status.textContent = 'Đang tải bản đồ…';
  }
  function failed() {
    full(false);
    frame.classList.add('failed');
    status.hidden = false;
    status.replaceChildren(
      'Không tải được bản đồ. Bạn vẫn có thể xem từng chuyến đi.',
      button(
        null,
        'Thử lại',
        () => {
          frame.classList.remove('failed');
          loading();
          if (window.L) requestAnimationFrame(retry);
          else {
            const script = document.createElement('script');
            script.src = one('script[src*="leaflet.js"]').src;
            script.onload = retry;
            script.onerror = failed;
            document.head.append(script);
          }
        },
        'outline',
      ),
    );
  }
  loading();
  return {
    failed,
    watch(layer) {
      let received = false;
      layer.on('tileload', () => {
        received = true;
        status.hidden = true;
      });
      layer.on('load', () => {
        if (!received) failed();
      });
    },
  };
}

function forms() {
  const confirm = el('dialog', 'question');
  confirm.setAttribute('aria-labelledby', 'questionTitle');
  const title = el('h2', '', 'Xác nhận xoá');
  title.id = 'questionTitle';
  const message = el('p', '');
  const actions = el('div', 'row end');
  let answer;
  function finish(value) {
    confirm.close();
    answer(value);
  }
  confirm.oncancel = (e) => {
    e.preventDefault();
    finish(false);
  };
  const cancel = button(null, 'Quay lại', () => finish(false), 'link');
  const yes = button(null, 'Xoá', () => finish(true), 'btn');
  actions.append(cancel, yes);
  confirm.append(title, message, actions);
  document.body.append(confirm);
  function ask(text, discard = false) {
    if (confirm.open) return Promise.resolve(false);
    title.textContent = discard ? 'Bỏ thay đổi?' : 'Xác nhận xoá';
    cancel.textContent = discard ? 'Tiếp tục viết' : 'Quay lại';
    yes.textContent = discard ? 'Bỏ thay đổi' : 'Xoá';
    confirm.returnValue = '';
    message.textContent = text;
    confirm.showModal();
    return new Promise((resolve) => {
      answer = resolve;
    });
  }
  for (const form of document.querySelectorAll('dialog form')) {
    const dialog = form.closest('dialog');
    let dirty = false;
    form.oninput = (e) => {
      dirty = true;
      e.target.removeAttribute('aria-invalid');
      if (e.target.nextElementSibling?.classList.contains('validation'))
        e.target.nextElementSibling.remove();
    };
    form.addEventListener(
      'invalid',
      (e) => {
        const field = e.target;
        field.setAttribute('aria-invalid', 'true');
        if (!field.nextElementSibling?.classList.contains('validation'))
          field.after(el('small', 'validation', field.validationMessage));
      },
      true,
    );
    dialog.addEventListener('close', () => {
      dirty = false;
      form.querySelectorAll('.validation').forEach((n) => n.remove());
      form.querySelectorAll('[aria-invalid]').forEach((n) => n.removeAttribute('aria-invalid'));
    });
    async function guard(e) {
      if (!dirty) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      if (form.querySelector('[type=submit]').disabled) return;
      if (await ask('Nội dung chưa lưu sẽ bị mất.', true)) dialog.close();
    }
    dialog.addEventListener('cancel', guard, true);
    form.querySelector('[id$="Cancel"]').addEventListener('click', guard, true);
  }
  for (const id of ['pwCurrent', 'pwNext', 'pwNext2']) {
    const label = el('label', '', $(id).placeholder);
    label.htmlFor = id;
    $(id).before(label);
    $(id).autocomplete = id === 'pwCurrent' ? 'current-password' : 'new-password';
  }
  return ask;
}

export function setup({ startDate, setMedia, handleFiles, retryMap, resizeMap }) {
  login();
  navigation(startDate);
  const updateFilters = filters();
  const resetZoom = gallery(handleFiles);
  const ask = forms();
  const map = mapControls(retryMap, resizeMap);
  const reveal =
    'IntersectionObserver' in window
      ? new IntersectionObserver((entries) => {
          for (const entry of entries)
            if (entry.isIntersecting) {
              entry.target.classList.add('arrived');
              reveal.unobserve(entry.target);
            }
        })
      : null;
  return {
    map,
    ask,
    resetZoom,
    timeline(card, event, diaries, previous) {
      const year = event.event_date.slice(0, 4);
      if (year !== previous?.event_date.slice(0, 4)) $('timelineList').append(el('div', 'era', year));
      const body = el('div', 'story-copy');
      const count = diaries.filter((d) => d.event_id === event.id).length;
      body.append(card.querySelector('.memory-date'), ...Array.from(card.children).slice(1));
      if (count) body.append(el('span', 'small muted', count + ' nhật ký'));
      card.append(body);
      reveal?.observe(card);
    },
    trip(card, trip, library) {
      const ids = new Set(library.albums.filter((a) => a.trip_id === trip.id).map((a) => a.id));
      const photo =
        library.links.find((l) => l.kind === 'trip' && l.target_id === trip.id) ||
        library.albumPhotos.find((a) => ids.has(a.album_id));
      if (photo) card.prepend(cover(photo.photo_id, setMedia));
    },
    letter(card, l) {
      const envelope = card.querySelector('.letter-icon');
      envelope.replaceChildren(icon(l.locked ? 'lock' : 'heart'));
      if (l.locked) {
        const days = Math.ceil((Date.parse(l.open_date + 'T00:00:00+07:00') - Date.now()) / 86400000);
        card.querySelector('button').textContent = days > 0 ? 'Còn ' + days + ' ngày' : 'Xem ngày mở';
      }
    },
    album(button, a, photos) {
      const title = el('span', 'album-name', a.title);
      const info = el(
        'span',
        'album-meta',
        photos.length +
          ' ảnh' +
          (a.album_month ? '   ·   ' + a.album_month.split('-').reverse().join('/') : ''),
      );
      button.replaceChildren(photos.length ? cover(photos[0].id, setMedia) : icon('album'), title, info);
      button.setAttribute('aria-pressed', String(button.classList.contains('active')));
    },
    updateFilters,
    grid(grid, photos, n, makeTile) {
      const fragment = document.createDocumentFragment();
      const counts = new Map();
      for (const photo of photos) {
        const key = photo.taken?.slice(0, 7) || '';
        counts.set(key, (counts.get(key) || 0) + 1);
      }
      let month, cols, heights;
      photos.forEach((p, i) => {
        const key = p.taken?.slice(0, 7) || '';
        if (month !== key) {
          month = key;
          const row = el('div', 'grid');
          const columns = Math.min(n, counts.get(key));
          if (columns === 1) row.classList.add('solo');
          cols = Array.from({ length: columns }, () => el('div', 'col'));
          heights = Array(columns).fill(0);
          row.append(...cols);
          fragment.append(
            el(
              'h4',
              'month-label',
              key ? 'Tháng ' + key.split('-').reverse().join(' / ') : 'Chưa ghi ngày',
            ),
            row,
          );
        }
        const index = heights.indexOf(Math.min(...heights));
        heights[index] += p.h / p.w;
        cols[index].append(makeTile(p, i));
      });
      grid.replaceChildren(fragment);
    },
  };
}
