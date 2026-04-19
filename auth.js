// auth.js
// ระบบจำลองการ Authentication และจัดการ State แบบ Frontend-only โดยใช้ localStorage

// โหลดแอนิเมชันตอนเปิดหน้าเว็บ
(function initLoader() {
    const style = document.createElement('style');
    style.innerHTML = `
        #global-loader { position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: #fffdfd; z-index: 99999; display: flex; flex-direction: column; justify-content: center; align-items: center; transition: opacity 0.6s ease, visibility 0.6s ease; }
        #global-loader.hidden { opacity: 0; visibility: hidden; pointer-events: none; }
        .loader-logo { font-size: 40px; font-weight: 800; color: var(--amaranth-pink); margin-bottom: 20px; animation: pulseLoader 1s infinite alternate ease-in-out; }
        .loader-logo span { color: var(--cyclamen); }
        .spinner { width: 45px; height: 45px; border: 5px solid var(--misty-rose); border-top: 5px solid var(--cyclamen); border-radius: 50%; animation: spinLoader 1s linear infinite; }
        @keyframes pulseLoader { 0% { transform: scale(1); } 100% { transform: scale(1.1); } }
        @keyframes spinLoader { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
    `;
    document.head.appendChild(style);
    
    document.addEventListener("DOMContentLoaded", () => {
        const loader = document.createElement('div');
        loader.id = 'global-loader';
        loader.innerHTML = '<div class="loader-logo">SPU <span>NS</span></div><div class="spinner"></div>';
        document.body.prepend(loader);
        
        // Hide after fake loading delay
        setTimeout(() => {
            loader.classList.add('hidden');
        }, 500); 
    });
})();

function checkAuth() {
    return localStorage.getItem('isLoggedIn') === 'true';
}

function loginUser() {
    localStorage.setItem('isLoggedIn', 'true');
    // หากเพิ่งเคยล็อกอินครั้งแรก ให้เซ็ตโปรไฟล์ตั้งต้นของระบบ
    if (!localStorage.getItem('currentUser')) {
        localStorage.setItem('currentUser', JSON.stringify({
            username: "Sorawit Somkongkaew",
            profileImage: "./img/IMG_8429.jpg",
            bio: "คณะเทคโนโลยีสารสนเทศ | ชอบเรียนรู้เทคโนโลยีใหม่ๆ 💡"
        }));
    }
    window.location.href = 'main.html';
}

function logoutUser() {
    localStorage.setItem('isLoggedIn', 'false');
    window.location.href = 'main.html'; 
}

function getCurrentUser() {
    try {
        const profileStored = localStorage.getItem('noteDropProfile');
        if (profileStored) {
            const p = JSON.parse(profileStored);
            return {
                username: p.name || "bEauty_เจ้าของสวนอ้อย",
                profileImage: p.imageSrc || "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80",
                bio: p.bio || ""
            };
        }
    } catch(e) {}

    try {
        const stored = localStorage.getItem('currentUser');
        if (stored) return JSON.parse(stored);
    } catch(e) {}
    
    return {
        username: "Guest",
        profileImage: "https://ui-avatars.com/api/?name=Guest&background=random&size=100",
        bio: "Please log in."
    };
}

function updateCurrentUser(newData) {
    const current = getCurrentUser();
    const updated = { ...current, ...newData };
    localStorage.setItem('currentUser', JSON.stringify(updated));
    localStorage.removeItem('noteDropProfile'); // Clear legacy profile data
}

// อัปเดต Navbar ทันทีเมื่อโหลดหน้า (ใช้งานได้กับทุกหน้าที่มี .nav-icons)
document.addEventListener('DOMContentLoaded', () => {
    const navIcons = document.querySelector('.nav-icons');
    if (navIcons) {
        const isLoggedIn = checkAuth();
        const user = getCurrentUser();
        
        let navHtml = `
            <a href="main.html" style="text-decoration:none;"><span title="หน้าหลัก"><i data-lucide="home" style="width:24px; height:24px; color:var(--dim-gray);"></i></span></a>
        `;

        if (isLoggedIn) {
            navHtml += `
                <div style="position:relative; display:flex;" id="userProfileDropdown">
                    <div id="profileClickArea" style="display:flex; align-items:center; cursor:pointer;" title="เมนูบัญชี">
                        <img src="${user.profileImage}" alt="Profile" class="profile-pic" style="border: 2px solid var(--cyclamen);">
                        <i data-lucide="chevron-down" style="width:16px;height:16px; margin-left:3px; color:var(--cadet-gray);"></i>
                    </div>
                    
                    <div id="profileMenu" style="position:absolute; top:120%; right:0; background:white; border-radius:12px; box-shadow:0 10px 30px rgba(0,0,0,0.1); width:200px; padding:5px 0; opacity:0; visibility:hidden; transform:translateY(10px); transition:all 0.3s ease; z-index:100; border:1px solid var(--misty-rose); overflow:hidden;">
                        <div style="padding: 10px 15px; border-bottom: 1px solid var(--misty-rose); margin-bottom: 5px;">
                            <div style="font-weight:bold; color:var(--dim-gray); font-size:14px; text-overflow:ellipsis; overflow:hidden; white-space:nowrap;">${user.username}</div>
                        </div>
                        <a href="profile.html" style="display:flex; align-items:center; gap:10px; padding:10px 15px; color:var(--dim-gray); text-decoration:none; font-size:14px; transition:background 0.2s;" onmouseover="this.style.background='var(--misty-rose)'; this.style.color='var(--cyclamen)'" onmouseout="this.style.background='transparent'; this.style.color='var(--dim-gray)'">
                            <i data-lucide="user" style="width:18px;height:18px;"></i> โปรไฟล์ของฉัน
                        </a>
                        <a href="upload.html" style="display:flex; align-items:center; gap:10px; padding:10px 15px; color:var(--dim-gray); text-decoration:none; font-size:14px; transition:background 0.2s;" onmouseover="this.style.background='var(--misty-rose)'; this.style.color='var(--cyclamen)'" onmouseout="this.style.background='transparent'; this.style.color='var(--dim-gray)'">
                            <i data-lucide="plus-circle" style="width:18px;height:18px;"></i> อัปโหลดโน้ตใหม่
                        </a>
                        <a href="main.html?view=bookmarks" style="display:flex; align-items:center; gap:10px; padding:10px 15px; color:var(--dim-gray); text-decoration:none; font-size:14px; transition:background 0.2s;" onmouseover="this.style.background='var(--misty-rose)'; this.style.color='var(--cyclamen)'" onmouseout="this.style.background='transparent'; this.style.color='var(--dim-gray)'">
                            <i data-lucide="bookmark" style="width:18px;height:18px;"></i> บุ๊กมาร์กของฉัน
                        </a>
                        <a href="main.html?view=favorites" style="display:flex; align-items:center; gap:10px; padding:10px 15px; color:var(--dim-gray); text-decoration:none; font-size:14px; transition:background 0.2s;" onmouseover="this.style.background='var(--misty-rose)'; this.style.color='var(--cyclamen)'" onmouseout="this.style.background='transparent'; this.style.color='var(--dim-gray)'">
                            <i data-lucide="heart" style="width:18px;height:18px;"></i> โน้ตที่ถูกใจ
                        </a>
                        <div style="height:1px; background:var(--misty-rose); margin: 5px 0;"></div>
                        <a href="javascript:logoutUser()" id="logoutBtn" style="display:flex; align-items:center; gap:10px; padding:10px 15px; color:var(--amaranth-pink); text-decoration:none; font-size:14px; transition:background 0.2s;" onmouseover="this.style.background='var(--misty-rose)'" onmouseout="this.style.background='transparent'">
                            <i data-lucide="log-out" style="width:18px;height:18px;"></i> ออกจากระบบ
                        </a>
                    </div>
                </div>
            `;
        } else {
            navHtml += `
                <a href="login.html" class="primary-btn-small" style="text-decoration:none; padding:8px 16px; margin-left:10px; font-weight:bold; box-shadow:0 2px 5px rgba(246,154,189,0.3);">เข้าสู่ระบบ</a>
            `;
        }
        
        // แทรกลงไปใน Navbar 
        navIcons.innerHTML = navHtml;
        if(window.lucide) lucide.createIcons();
        
        // Add Profile Dropdown logic
        if (isLoggedIn) {
            const profileClickArea = document.getElementById('profileClickArea');
            const profileMenu = document.getElementById('profileMenu');
            
            if(profileClickArea && profileMenu) {
                profileClickArea.addEventListener('click', (e) => {
                    e.stopPropagation();
                    if(profileMenu.style.visibility === 'visible') {
                        profileMenu.style.opacity = '0';
                        profileMenu.style.visibility = 'hidden';
                        profileMenu.style.transform = 'translateY(10px)';
                    } else {
                        profileMenu.style.opacity = '1';
                        profileMenu.style.visibility = 'visible';
                        profileMenu.style.transform = 'translateY(0)';
                    }
                });
                
                document.addEventListener('click', (e) => {
                    if(profileMenu.style.visibility === 'visible' && !profileMenu.contains(e.target) && !profileClickArea.contains(e.target)) {
                        profileMenu.style.opacity = '0';
                        profileMenu.style.visibility = 'hidden';
                        profileMenu.style.transform = 'translateY(10px)';
                    }
                });
            }
        }
    }
    
    // ป้องกันการเข้าถึงหน้าที่มีสิทธิ์เฉพาะตอนยังไม่ได้ลงชื่อเข้าใช้
    const protectedPages = ['upload.html', 'edit-profile.html'];
    const currentPage = window.location.pathname.split('/').pop() || '';
    
    // หน้าโปรไฟล์ ถ้ากดเข้าแต่ยังไม่ล็อกอิน และไม่มี user พารามิเตอร์ ให้ดีดกลับไปล็อกอิน
    if (currentPage === 'profile.html' && !checkAuth()) {
        const params = new URLSearchParams(window.location.search);
        if (!params.get('user')) {
             window.location.href = 'login.html';
        }
    }

    if (protectedPages.includes(currentPage) && !checkAuth()) {
        window.location.href = 'login.html';
    }
});
