let currentNoteId = null;
let currentNote = null;

document.addEventListener('DOMContentLoaded', () => {
    // ดึง ID จาก URL
    const urlParams = new URLSearchParams(window.location.search);
    currentNoteId = urlParams.get('id');

    if (!currentNoteId) {
        document.getElementById('note-container').innerHTML = '<h2 style="text-align:center; padding: 40px;">ไม่พบข้อมูลโพสต์ (No ID provided)</h2>';
        return;
    }

    currentNote = db.notes.find(n => n.id == currentNoteId);

    if (!currentNote) {
        document.getElementById('note-container').innerHTML = '<h2 style="text-align:center; padding: 40px;">ไม่พบข้อมูลโพสต์ในระบบ</h2>';
        return;
    }

    renderContent();
});

function renderContent() {
    const container = document.getElementById('note-container');
    
    const likeIconClass = currentNote.isFavorite ? 'fa-solid' : 'fa-regular';
    const bookmarkIconClass = currentNote.isBookmarked ? 'fa-solid' : 'fa-regular';
    
    let commentsHtml = currentNote.comments.map(c => `
        <div class="comment-item">
            <img class="avatar" src="${c.user.profileImage}" onerror="this.src='https://ui-avatars.com/api/?name=${c.user.username}&background=random'">
            <p><span>${c.user.username}</span> : ${c.text}</p>
        </div>
    `).join('');

    if (currentNote.comments.length === 0) {
        commentsHtml = `<p style="color:var(--text-muted); font-size:14px; text-align:center; padding: 10px;">ยังไม่มีคอมเมนต์ เป็นคนแรกที่แสดงความคิดเห็นสิ!</p>`;
    }

    container.innerHTML = `
        <h1 style="color: var(--primary-color); margin-bottom: 10px; font-size: 24px;">วิชา : ${currentNote.tag}</h1>
        <div class="author" onclick="window.location.href='profile.html?user=' + encodeURIComponent('${currentNote.user.username}');" style="cursor: pointer; transition: opacity 0.2s;" onmouseover="this.style.opacity=0.8" onmouseout="this.style.opacity=1" title="ดูโปรไฟล์">
          <img src="${currentNote.user.profileImage}" alt="avatar" onerror="this.src='https://ui-avatars.com/api/?name=${currentNote.user.username}&background=random'" />
          <span>${currentNote.user.username}</span>
        </div>
        
        <div class="stats">
          <div class="stat-badge"><i class="fa-solid fa-clock"></i> ล่าสุด</div>
          <div class="stat-badge"><i class="fa-solid fa-chart-column"></i> ${currentNote.difficulty || 'ปานกลาง'}</div>
          <div class="stat-badge"><i class="fa-solid fa-eye"></i> ${currentNote.views || Math.floor(Math.random()*100)+1} คน</div>
          <div class="stat-badge">
            <i class="${likeIconClass} fa-heart" style="color:var(--primary-color)"></i> <span>${currentNote.likes || 0}</span>
          </div>
        </div>

        <button class="likebtn" onclick="likePost()">
          <i class="${likeIconClass} fa-heart"></i> Like
        </button>
        <button class="bookmark-btn" onclick="bookmark()">
          <i class="${bookmarkIconClass} fa-bookmark"></i> Bookmark
        </button>

        <hr class="divider" />
        
        <div class="content-section">
          <div class="content-text">
            <h2>เนื้อหา</h2>
            ${currentNote.image ? `
              <div style="margin-bottom: 15px;">
                <img src="${currentNote.image}" style="max-width:100%; border-radius:12px; margin-bottom:10px; cursor:zoom-in;" onerror="this.style.display='none'" onclick="openImageModal(this.src)" title="คลิกเพื่อดูรูปเต็ม">
                <br>
                <button onclick="downloadImageDirectly('${currentNote.image}')" style="background-color: var(--primary-color); color: white; border: none; padding: 10px 20px; border-radius: 8px; display: inline-flex; align-items: center; gap: 8px; cursor: pointer; font-size: 14px; box-shadow: 0 4px 10px rgba(246,154,189,0.3); transition: transform 0.2s;" onmouseover="this.style.transform='translateY(-2px)'" onmouseout="this.style.transform='translateY(0)'">
                    <i class="fa-solid fa-download"></i> โหลดรูปเก็บไว้
                </button>
              </div>
            ` : ''}
            <p>${currentNote.desc}</p>
          </div>
          <div class="keyword-box">
            <h2>คำสำคัญ</h2>
            <div class="keyword-inner">
              <p>${currentNote.tag}</p>
            </div>
          </div>
        </div>

        <hr class="divider" />

        <div class="comment-section">
          <h2>คอมเมนต์</h2>
          <div class="comment-list" id="commentList">
            ${commentsHtml}
          </div>
          <div class="comment-input-container">
            <input type="text" placeholder="พิมพ์คอมเมนต์ของคุณ..." class="comment-input" id="commentinput" onkeypress="checkEnter(event)" />
          </div>
        </div>
    `;
}

function checkEnter(event) {
    if (event.key === 'Enter') { 
        const input = document.getElementById('commentinput');
        const text = input.value.trim(); 
        if (!text) return;
        
        // Add to db
        const user = typeof getCurrentUser === 'function' ? getCurrentUser() : { username: "You", profileImage: "https://ui-avatars.com/api/?name=You&background=random" };
        
        currentNote.comments.push({
            id: Date.now(),
            user: user,
            text: text,
            time: "เพิ่งโพสต์"
        });
        
        renderContent();
    }
}

// Image Modal & Download Logic
function openImageModal(src) {
    const modal = document.getElementById('imageModal');
    const fullImg = document.getElementById('fullImage');
    fullImg.src = src;
    modal.style.display = 'flex';
}

function closeImageModal() {
    document.getElementById('imageModal').style.display = 'none';
}

async function downloadImage() {
    const fullImgSrc = document.getElementById('fullImage').src;
    try {
        // Fetch the image as a blob
        const response = await fetch(fullImgSrc);
        const blob = await response.blob();
        
        // Create an object URL from the blob
        const blobUrl = window.URL.createObjectURL(blob);
        
        // Create an anchor and trigger download
        const a = document.createElement('a');
        a.href = blobUrl;
        a.download = currentNote.tag + '_NoteDrop_' + new Date().getTime() + '.png';
        document.body.appendChild(a);
        a.click();
        
        // Clean up
        document.body.removeChild(a);
        window.URL.revokeObjectURL(blobUrl);
    } catch (e) {
        console.error("Download failed, using fallback:", e);
        // Fallback for cross-origin images that block fetch
        const a = document.createElement('a');
        a.href = fullImgSrc;
        a.download = 'NoteDrop_Image.png';
        a.target = '_blank';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    }
}

async function downloadImageDirectly(src) {
    try {
        const response = await fetch(src);
        const blob = await response.blob();
        const blobUrl = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = blobUrl;
        a.download = currentNote.tag + '_NoteDrop_' + new Date().getTime() + '.png';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(blobUrl);
    } catch (e) {
        console.error("Download failed, using fallback:", e);
        const a = document.createElement('a');
        a.href = src;
        a.download = 'NoteDrop_Image.png';
        a.target = '_blank';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    }
}

function bookmark() {
    currentNote.isBookmarked = !currentNote.isBookmarked;
    renderContent();
}

function likePost() {
    currentNote.isFavorite = !currentNote.isFavorite;
    if(currentNote.isFavorite) {
        currentNote.likes = (currentNote.likes || 0) + 1;
    } else {
        currentNote.likes = Math.max(0, (currentNote.likes || 1) - 1);
    }
    renderContent();
}
