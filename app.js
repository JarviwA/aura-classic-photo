let posts = [];

async function fetchPosts() {
    try {
        const res = await fetch('/api/db');
        const data = await res.json();
        if (data && data.rows) {
            posts = data.rows.reverse();
        }
    } catch (e) {
        console.error("Gagal memuat database:", e);
        posts = [
            {
                id: '1',
                author: 'Frederico',
                image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
                caption: 'Kembalinya estetika grid 1:1 murni tanpa paksaan algoritma Reels.',
                likes: '142',
                created_at: new Date().toISOString()
            },
            {
                id: '2',
                author: 'Aura Creator',
                image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=800&q=80',
                caption: 'Fotografi lanskap sejati dalam bingkai klasik.',
                likes: '89',
                created_at: new Date().toISOString()
            }
        ];
    }
    renderFeed();
}

function renderFeed() {
    const wrapper = document.getElementById('feedWrapper');
    if (posts.length === 0) {
        wrapper.innerHTML = '<div class="loading-state">Belum ada momen terunggah. Jadilah yang pertama!</div>';
        return;
    }

    wrapper.innerHTML = posts.map(p => `
        <article class="post-card">
            <div class="post-header">
                <div class="post-avatar">${p.author ? p.author.substring(0,2).toUpperCase() : 'FJ'}</div>
                <div class="post-user">${p.author || 'Frederico'}</div>
            </div>
            <div class="post-image-container">
                <img src="${p.image}" alt="Post photo" loading="lazy">
            </div>
            <div class="post-body">
                <div class="post-actions-bar">
                    <button class="action-btn" onclick="likePost(this)">
                        <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                        <span>${p.likes || '12'}</span>
                    </button>
                </div>
                <div class="post-caption"><span>${p.author || 'Frederico'}</span>${p.caption}</div>
            </div>
        </article>
    `).join('');
}

function openUploadModal() {
    document.getElementById('uploadModal').style.display = 'flex';
}

function closeUploadModal() {
    document.getElementById('uploadModal').style.display = 'none';
}

async function handleUpload(e) {
    e.preventDefault();
    const author = document.getElementById('postAuthor').value;
    const image = document.getElementById('postImage').value;
    const caption = document.getElementById('postCaption').value;

    const newRow = {
        id: Date.now().toString(),
        author: author,
        image: image,
        caption: caption,
        likes: '1',
        created_at: new Date().toISOString()
    };

    try {
        await fetch('/api/db', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ action: 'append', row: newRow })
        });
    } catch (e) {
        console.error("Gagal menyimpan ke server:", e);
    }

    posts.unshift(newRow);
    renderFeed();
    closeUploadModal();
    document.getElementById('uploadForm').reset();
}

function likePost(btn) {
    const span = btn.querySelector('span');
    let count = parseInt(span.textContent);
    span.textContent = count + 1;
    btn.style.color = 'var(--color-primary)';
}

function openExploreModal(e) {
    e.preventDefault();
    alert('Mode Jelajahi: Menampilkan kurasi foto murni berasio 1:1 terbaik dari komunitas.');
}

function toggleProfile(e) {
    e.preventDefault();
    alert('Profil Anda: Menampilkan galeri susunan 1:1 klasik tanpa gangguan iklan atau rekomendasi algoritmik.');
}

window.onload = fetchPosts;
