// --- 1. ข้อมูลผู้ใช้ปัจจุบัน ---
const currentUser = {
    id: 'u1',
    name: 'รินิน ทิพรส',
    avatar: 'https://ui-avatars.com/api/?name=Rinin&background=random',
    faculty: 'คณะเทคโนโลยีสารสนเทศ',
    major: 'วิทยาการคอมพิวเตอร์และนวัตกรรมการพัฒนาซอฟต์แวร์',
    year: '1'
};

// --- 2. ตัวแปรเก็บสถานะการเลือก (State) ---
let filters = { faculty: currentUser.faculty, major: currentUser.major, year: currentUser.year };
let selectedCourse = null;
let currentViewMode = 'courses'; // 'courses', 'bookmarks', 'favorites'

// --- 3. ฟังก์ชันเริ่มทำงานเมื่อโหลดหน้าเว็บเสร็จ ---
document.addEventListener('DOMContentLoaded', () => {
    initSidebar();
    
    // ตรวจสอบ URL parameters ว่าเปิดมาโหมดไหน
    const urlParams = new URLSearchParams(window.location.search);
    const view = urlParams.get('view');
    
    if (view === 'bookmarks') {
        showBookmarks();
    } else if (view === 'favorites') {
        showFavorites();
    } else {
        showAllCourses();
    }

    // ปิด Dropdown เมื่อคลิกที่อื่น
    document.addEventListener('click', (e) => {
        const dropdown = document.getElementById('search-dropdown-results');
        const searchInput = document.getElementById('search-input');
        if (dropdown && searchInput && !searchInput.contains(e.target) && !dropdown.contains(e.target)) {
            dropdown.classList.remove('show');
        }
    });
});

// --- 4. ฟังก์ชันจัดการ Sidebar UI สลับโหมด ---
function updateSidebarUI(mode) {
    document.querySelectorAll('.sidebar-menu-item').forEach(el => el.classList.remove('active'));
    
    if (mode === 'courses') {
        document.getElementById('menu-all-courses').classList.add('active');
    } else if (mode === 'bookmarks') {
        document.getElementById('menu-bookmarks').classList.add('active');
    } else if (mode === 'favorites') {
        document.getElementById('menu-favorites').classList.add('active');
    }
}

function showAllCourses() {
    currentViewMode = 'courses';
    selectedCourse = null;
    updateSidebarUI('courses');
    
    document.getElementById("view-courses").classList.remove("hidden");
    document.getElementById("view-notes").classList.add("hidden");
    
    // รีเซ็ตการกรองใน Sidebar
    document.querySelectorAll('.filter-group').forEach(el => el.style.opacity = '1');
    document.querySelectorAll('.filter-group select').forEach(el => el.disabled = false);

    const searchInput = document.getElementById("search-input");
    if (searchInput) searchInput.value = "";
    
    renderCourses();
}

function showBookmarks() {
    currentViewMode = 'bookmarks';
    selectedCourse = null;
    updateSidebarUI('bookmarks');
    
    // ซ่อนวิชา และแสดงโหมด Notes
    document.getElementById("view-courses").classList.add("hidden");
    document.getElementById("view-notes").classList.remove("hidden");
    
    // ปิดการใช้งานตัวกรองชั่วคราว
    document.querySelectorAll('.filter-group').forEach(el => el.style.opacity = '0.5');
    document.querySelectorAll('.filter-group select').forEach(el => el.disabled = true);

    // อัปเดต UI ส่วน Header ของ Notes
    document.getElementById("selected-course-code").innerHTML = `<i class="fa-solid fa-bookmark"></i> Bookmarks`;
    document.getElementById("selected-course-code").style.background = 'var(--amaranth-pink)';
    document.getElementById("selected-course-code").style.color = 'white';
    
    document.getElementById("selected-course-name").textContent = "บุ๊กมาร์กของฉัน";
    document.getElementById("selected-course-desc").textContent = "รายการโพสต์ที่คุณบันทึกไว้เพื่ออ่านภายหลัง";
    document.getElementById("btn-upload-note").style.display = 'none';
    document.getElementById("btn-back-courses").style.display = 'none';
    
    const searchInput = document.getElementById("search-input");
    if (searchInput) searchInput.value = "";

    renderNotesList(db.notes.filter(n => n.isBookmarked), 'bookmarks');
}

function showFavorites() {
    currentViewMode = 'favorites';
    selectedCourse = null;
    updateSidebarUI('favorites');
    
    // ซ่อนวิชา และแสดงโหมด Notes
    document.getElementById("view-courses").classList.add("hidden");
    document.getElementById("view-notes").classList.remove("hidden");
    
    // ปิดการใช้งานตัวกรองชั่วคราว
    document.querySelectorAll('.filter-group').forEach(el => el.style.opacity = '0.5');
    document.querySelectorAll('.filter-group select').forEach(el => el.disabled = true);

    // อัปเดต UI ส่วน Header ของ Notes
    document.getElementById("selected-course-code").innerHTML = `<i class="fa-solid fa-heart"></i> Favorites`;
    document.getElementById("selected-course-code").style.background = 'var(--cyclamen)';
    document.getElementById("selected-course-code").style.color = 'white';
    
    document.getElementById("selected-course-name").textContent = "รายการโปรด";
    document.getElementById("selected-course-desc").textContent = "โพสต์ที่คุณเคยกดถูกใจไว้ทั้งหมด";
    document.getElementById("btn-upload-note").style.display = 'none';
    document.getElementById("btn-back-courses").style.display = 'none';
    
    const searchInput = document.getElementById("search-input");
    if (searchInput) searchInput.value = "";

    renderNotesList(db.notes.filter(n => n.isFavorite), 'favorites');
}

// --- 5. ตัวกรองสาขาวิชา ---
function initSidebar() {
    const facultySelect = document.getElementById('filter-faculty');
    if(facultySelect) {
        facultySelect.innerHTML = Object.keys(db.universityStructure).map(fac => `<option value="${fac}">${fac}</option>`).join('');
        facultySelect.value = filters.faculty;
        updateMajorOptions();
    }
    
    const filterYear = document.getElementById('filter-year');
    if(filterYear) filterYear.value = filters.year;
}

function updateMajorOptions() {
    const majorSelect = document.getElementById('filter-major');
    if(!majorSelect) return;
    
    const majors = db.universityStructure[filters.faculty] || [];
    majorSelect.innerHTML = majors.map(maj => `<option value="${maj}">${maj}</option>`).join('');

    if (!majors.includes(filters.major)) filters.major = majors[0];
    majorSelect.value = filters.major;
}

function handleFacultyChange() {
    filters.faculty = document.getElementById('filter-faculty').value;
    updateMajorOptions();
    handleFilterChange();
}

function handleFilterChange() {
    filters.major = document.getElementById('filter-major').value;
    filters.year = document.getElementById('filter-year').value;
    showAllCourses(); // บังคับสลับโหมดกลับมาที่รายวิชา
}

// --- 6. ฟังก์ชันแสดงรายวิชา ---
function renderCourses() {
    const grid = document.getElementById('courses-grid');
    const empty = document.getElementById('courses-empty');
    if(!grid || !empty) return;

    const searchInput = document.getElementById('search-input');
    const query = searchInput ? searchInput.value.toLowerCase().trim() : '';

    let filteredCourses = [];

    if (query !== '') {
        document.getElementById('course-subtitle').textContent = `ผลการค้นหาสำหรับ "${query}"`;
        filteredCourses = db.courses.filter(c => 
            c.code.toLowerCase().includes(query) || 
            c.name.toLowerCase().includes(query)
        );
    } else {
        document.getElementById('course-subtitle').textContent = `แสดงรายวิชาสำหรับ ${filters.faculty} > ${filters.major} > ปี ${filters.year}`;
        filteredCourses = db.courses.filter(c =>
            c.faculty === filters.faculty && c.major === filters.major && c.year === filters.year
        );
    }

    if (filteredCourses.length > 0) {
        grid.style.display = 'grid';
        empty.classList.add('hidden');

        grid.innerHTML = filteredCourses.map(course => `
            <div class="course-card" onclick="selectCourse('${course.id}')">
                <div class="card-tag">#${course.code}</div>
                <h3 style="margin: 10px 0; font-size: 18px;">${course.name}</h3>
                <p style="margin:0;">
                    คลิกเพื่อดูสรุป <i class="fa-solid fa-arrow-right" style="margin-left:5px;"></i>
                </p>
            </div>
        `).join('');
    } else {
        grid.style.display = 'none';
        empty.classList.remove('hidden');
        if (query !== '') {
            empty.innerHTML = `<p>ไม่พบรายวิชาที่ตรงกับ "${query}"</p>`;
        } else {
            empty.innerHTML = `<p>ไม่พบรายวิชาในระบบ</p>`;
        }
    }
}

// --- 7. ฟังก์ชันจัดการเมื่อคลิกเลือกรายวิชา ---
function selectCourse(courseId) {
    currentViewMode = 'course_notes';
    selectedCourse = db.courses.find((c) => c.id === courseId);

    const searchInput = document.getElementById("search-input");
    if (searchInput) searchInput.value = "";

    document.getElementById("view-courses").classList.add("hidden");
    document.getElementById("view-notes").classList.remove("hidden");

    // อัปเดต UI ของ Header
    document.getElementById("selected-course-code").innerHTML = "#" + selectedCourse.code;
    document.getElementById("selected-course-code").style.background = 'var(--border-color)';
    document.getElementById("selected-course-code").style.color = 'var(--text-main)';
    
    document.getElementById("selected-course-name").textContent = selectedCourse.name;
    document.getElementById("selected-course-desc").textContent = "แหล่งรวมสรุป ข้อสอบเก่า และเลกเชอร์";
    document.getElementById("btn-upload-note").style.display = 'block';
    document.getElementById("btn-back-courses").style.display = 'block';

    const notes = db.notes.filter(n => n.courseId === selectedCourse.id);
    renderNotesList(notes, 'course_notes');
}

// --- 8. เรนเดอร์รายการ Notes ตามโหมด ---
function renderNotesList(notesList, contextMode) {
    const feed = document.getElementById('notes-feed');
    if(!feed) return;

    const searchInput = document.getElementById('search-input');
    const query = searchInput ? searchInput.value.toLowerCase().trim() : '';

    let filteredNotes = notesList;

    if (query !== '') {
        filteredNotes = notesList.filter(n => 
            n.desc.toLowerCase().includes(query) || 
            n.user.username.toLowerCase().includes(query) ||
            n.tag.toLowerCase().includes(query)
        );
    }

    if (filteredNotes.length > 0) {
        feed.innerHTML = filteredNotes.map(note => {
            let mediaHtml = note.image ? `<img src="${note.image}" class="note-img" onerror="this.src='https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&q=80&w=400'">` : 
            `<div style="display:flex; align-items:center; justify-content:center; padding: 30px 20px; background: linear-gradient(135deg, var(--amaranth-pink), var(--cyclamen)); color: white; min-height: 150px; text-align: center; border-radius: 12px 12px 0 0;">
                <i class="fa-solid fa-message" style="font-size:30px;"></i>
            </div>`;

            // ปุ่มที่แสดงมุมขวาบนของการ์ด
            let topIconHtml = '';
            if (contextMode === 'bookmarks') {
                topIconHtml = `<div class="book-mark-btn marked" onclick="toggleBookmark('${note.id}', event)"><i class="fa-solid fa-bookmark"></i></div>`;
            } else {
                topIconHtml = `<div class="like-btn ${note.isFavorite ? 'liked' : ''}" onclick="toggleLike('${note.id}', event)"><i class="${note.isFavorite ? 'fa-solid' : 'fa-regular'} fa-heart"></i> ${note.likes || 0}</div>`;
            }

            return `
            <div class="card" onclick="window.location.href='detail.html?id=${note.id}'">
                ${mediaHtml}
                <div class="card-content">
                    <div style="display:flex; justify-content:space-between; align-items:center;">
                        <div class="card-tag">${note.tag}</div>
                        ${topIconHtml}
                    </div>
                    <p class="card-text">${note.desc}</p>
                    <div class="card-user" onclick="event.stopPropagation(); window.location.href='profile.html?user=${encodeURIComponent(note.user.username)}';" style="cursor: pointer; transition: opacity 0.2s;" onmouseover="this.style.opacity=0.8" onmouseout="this.style.opacity=1" title="ดูโปรไฟล์">
                        <img src="${note.user.profileImage}" onerror="this.src='https://ui-avatars.com/api/?name=${note.user.username}&background=random'">
                        <span>${note.user.username}</span>
                    </div>
                </div>
            </div>`;
        }).join('');
    } else {
        if (query !== '') {
            feed.innerHTML = `<div style="grid-column: 1 / -1; text-align:center; padding:50px; background:#f9f9f9; border-radius:16px;">
                <p style="color:#666;">ไม่พบโพสต์สรุปที่ตรงกับ "${query}"</p>
            </div>`;
        } else {
            let emptyMsg = "ยังไม่มีสรุปในวิชานี้ เป็นคนแรกที่แชร์เลย!";
            let emptyIcon = "fa-book-open";
            if(contextMode === 'bookmarks') { emptyMsg = "ยังไม่มีรายการที่คุณบุ๊กมาร์กไว้"; emptyIcon = "fa-bookmark"; }
            if(contextMode === 'favorites') { emptyMsg = "ยังไม่มีรายการโพสต์ที่คุณกดหัวใจ"; emptyIcon = "fa-heart"; }
            
            feed.innerHTML = `
            <div style="grid-column: 1 / -1; text-align:center; padding:80px 20px; background:linear-gradient(to bottom, #ffffff, #fafafa); border-radius:16px; border:2px dashed var(--misty-rose);">
                <div style="background:var(--misty-rose); width:80px; height:80px; border-radius:50%; display:flex; align-items:center; justify-content:center; margin:0 auto 15px auto;">
                    <i class="fa-solid ${emptyIcon}" style="font-size:40px; color:var(--cyclamen);"></i>
                </div>
                <p style="color:var(--text-main); font-size:16px;">${emptyMsg}</p>
            </div>`;
        }
    }
}

function toggleLike(noteId, event) {
    if(event) event.stopPropagation(); 
    const note = db.notes.find(n => n.id == noteId);
    if (note) {
        note.isFavorite = !note.isFavorite;
        if(note.isFavorite) note.likes = (note.likes || 0) + 1;
        else note.likes = Math.max(0, (note.likes || 1) - 1);
        
        refreshCurrentView();
    }
}

function toggleBookmark(noteId, event) {
    if(event) event.stopPropagation(); 
    const note = db.notes.find(n => n.id == noteId);
    if (note) {
        note.isBookmarked = !note.isBookmarked;
        refreshCurrentView();
    }
}

function refreshCurrentView() {
    if (currentViewMode === 'bookmarks') {
        renderNotesList(db.notes.filter(n => n.isBookmarked), 'bookmarks');
    } else if (currentViewMode === 'favorites') {
        renderNotesList(db.notes.filter(n => n.isFavorite), 'favorites');
    } else if (currentViewMode === 'course_notes' && selectedCourse) {
        renderNotesList(db.notes.filter(n => n.courseId === selectedCourse.id), 'course_notes');
    }
}

function handleSearch() {
    if (currentViewMode === 'courses') {
        renderCourses();
    } else {
        refreshCurrentView();
    }

    const searchInput = document.getElementById('search-input');
    const dropdown = document.getElementById('search-dropdown-results');
    if (!searchInput || !dropdown) return;

    const query = searchInput.value.toLowerCase().trim();
    if (query === '') {
        dropdown.classList.remove('show');
        return;
    }

    let html = '';
    
    // ค้นหารายวิชา (แสดงสูงสุด 3 รายการ)
    const matchedCourses = db.courses.filter(c => c.code.toLowerCase().includes(query) || c.name.toLowerCase().includes(query)).slice(0, 3);
    matchedCourses.forEach(c => {
        html += `<div class="search-dropdown-item" onclick="selectCourse('${c.id}'); document.getElementById('search-dropdown-results').classList.remove('show');">
                    <i class="fa-solid fa-book"></i>
                    <div>
                        <div class="note-title" style="color: var(--primary-color);">#${c.code}</div>
                        <div style="font-size: 12px; color: var(--text-muted);">${c.name}</div>
                    </div>
                 </div>`;
    });

    // ค้นหาโน้ต (แสดงสูงสุด 3 รายการ)
    const matchedNotes = db.notes.filter(n => n.desc.toLowerCase().includes(query) || n.tag.toLowerCase().includes(query)).slice(0, 3);
    matchedNotes.forEach(n => {
        const desc = n.desc.length > 30 ? n.desc.substring(0, 30) + '...' : n.desc;
        html += `<a href="detail.html?id=${n.id}" class="search-dropdown-item" style="text-decoration:none;">
                    <i class="fa-solid fa-file-lines"></i>
                    <div>
                        <div class="note-title" style="color: var(--primary-color);">${n.tag}</div>
                        <div style="font-size: 12px; color: var(--text-muted);">${desc}</div>
                    </div>
                 </a>`;
    });

    if (html !== '') {
        dropdown.innerHTML = html;
        dropdown.classList.add('show');
    } else {
        dropdown.innerHTML = `<div style="padding: 15px; text-align: center; color: var(--text-muted); font-size: 14px;">ไม่พบผลลัพธ์</div>`;
        dropdown.classList.add('show');
    }
}

// --- 9. ฟังก์ชันจัดการหน้าต่าง Modal สำหรับอัปโหลดโพสต์ใหม่ ---
function openUploadModal() {
    document.getElementById('upload-modal').style.display = 'flex';
}

function closeUploadModal() {
    document.getElementById('upload-modal').style.display = 'none';
    document.getElementById('input-image-url').value = '';
    document.getElementById('input-caption').value = '';
}

function handlePostSubmit(e) {
    e.preventDefault();

    let imgUrl = document.getElementById('input-image-url').value;
    if(!imgUrl) imgUrl = 'https://images.unsplash.com/photo-1456324504439-367cee3b3c32?auto=format&fit=crop&q=80&w=400';

    const newNote = {
        id: `n${Date.now()}`,
        courseId: selectedCourse ? selectedCourse.id : null,
        tag: selectedCourse ? '#' + selectedCourse.code : '#GENERAL',
        user: { username: currentUser.name, profileImage: currentUser.avatar },
        image: imgUrl,
        images: [],
        comments: [],
        desc: document.getElementById('input-caption').value,
        likes: 0,
        isFavorite: false,
        isBookmarked: false,
        views: 0,
        difficulty: document.getElementById('input-level').value
    };

    db.notes.unshift(newNote); 
    closeUploadModal();
    refreshCurrentView(); 
}
