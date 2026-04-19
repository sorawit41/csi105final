// --- DATA STRUCTURE: Node ---
class NoteNode {
    constructor(noteData) {
        this.data = noteData;
        // Interaction State mapping from data.js
        this.isLiked = noteData.isFavorite || false;
        this.isSaved = noteData.isBookmarked || false;

        // For BST
        this.left = null;
        this.right = null;

        // For Linked List
        this.next = null;
    }
}

// --- DATA STRUCTURE: Binary Search Tree (BST) ---
class BinarySearchTree {
    constructor() {
        this.root = null;
    }

    insert(noteData) {
        const newNode = new NoteNode(noteData);
        if (this.root === null) {
            this.root = newNode;
        } else {
            this.insertNode(this.root, newNode);
        }
    }

    insertNode(node, newNode) {
        if (newNode.data.id < node.data.id) {
            if (node.left === null) node.left = newNode;
            else this.insertNode(node.left, newNode);
        } else {
            if (node.right === null) node.right = newNode;
            else this.insertNode(node.right, newNode);
        }
    }

    getSortedNotes(node = this.root, result = []) {
        if (node !== null) {
            this.getSortedNotes(node.left, result);
            result.push(node);
            this.getSortedNotes(node.right, result);
        }
        return result;
    }
}

// --- DATA STRUCTURE: Linked List ---
class LinkedList {
    constructor() {
        this.head = null;
        this.size = 0;
        this.maxSize = 4;
    }

    addFirst(noteData) {
        if (this.head && this.head.data.id === noteData.id) return;

        const newNode = new NoteNode(noteData);
        newNode.next = this.head;
        this.head = newNode;
        this.size++;

        let current = this.head;
        let count = 1;
        while (current.next !== null) {
            if (count >= this.maxSize) {
                current.next = null;
                this.size = this.maxSize;
                break;
            }
            current = current.next;
            count++;
        }
    }

    getAll() {
        let result = [];
        let current = this.head;
        while (current !== null) {
            result.push(current);
            current = current.next;
        }
        return result;
    }
}

// Global Variables
const notesTree = new BinarySearchTree();
const historyList = new LinkedList();
let currentTab = 'my_notes'; // 'my_notes' or 'saved_notes'

document.addEventListener("DOMContentLoaded", () => {
    // 1. Initialize Data
    initData();

    // 2. Render Header
    renderProfileHeader();

    // 3. Render Tabs & Grids
    setupTabs();
    renderMainGrid();
    renderHistoryGrid();
    setupSearch();
});

function initData() {
    // Build BST from db.notes (from data.js)
    if (typeof db !== 'undefined' && db.notes) {
        db.notes.forEach(note => {
            notesTree.insert(note);
        });
    }

    // Load History from Local Storage
    const savedHistory = localStorage.getItem('noteDropHistory');
    if (savedHistory) {
        const historyIds = JSON.parse(savedHistory);
        const allNotes = notesTree.getSortedNotes().map(n => n.data);
        for (let i = historyIds.length - 1; i >= 0; i--) {
            const noteData = allNotes.find(n => n.id === historyIds[i]);
            if (noteData) {
                historyList.addFirst(noteData);
            }
        }
    }
}

function renderProfileHeader() {
    const profileHeader = document.getElementById('profileHeader');
    if (!profileHeader) return;

    // 1. Get current logged in user
    let currentUser = "Guest";
    const savedProfile = localStorage.getItem('noteDropProfile');
    if (savedProfile) {
        currentUser = JSON.parse(savedProfile).name;
    } else {
        const savedAuth = localStorage.getItem('currentUser');
        if (savedAuth) {
            currentUser = JSON.parse(savedAuth).username;
        }
    }

    // 2. See if URL has ?user=
    const urlParams = new URLSearchParams(window.location.search);
    const targetUser = urlParams.get('user');
    const isMyProfile = !targetUser || targetUser === currentUser;

    let profileInfo = {
        name: currentUser,
        bio: "Imagine a world where you can travel through time, experience different cultures, and live countless lives—all from the comfort of your own home.",
        imageSrc: "https://ui-avatars.com/api/?name=Guest&background=random&size=150"
    };

    if (isMyProfile) {
        const savedProfile = localStorage.getItem('noteDropProfile');
        if (savedProfile) {
            profileInfo = JSON.parse(savedProfile);
        } else {
            const savedAuth = localStorage.getItem('currentUser');
            if (savedAuth) {
                const c = JSON.parse(savedAuth);
                profileInfo = {
                    name: c.username,
                    bio: c.bio || profileInfo.bio,
                    imageSrc: c.profileImage
                };
            }
        }
    } else {
        profileInfo.name = targetUser;
        const allNotesNodes = notesTree.getSortedNotes();
        const userNote = allNotesNodes.find(n => n.data.user.username === targetUser);
        if (userNote) {
            profileInfo.imageSrc = userNote.data.user.image;
        } else {
            profileInfo.imageSrc = `https://ui-avatars.com/api/?name=${encodeURIComponent(targetUser)}&background=random&size=150`;
        }
    }

    const allNotesNodes = notesTree.getSortedNotes();
    let myNotesNodes = allNotesNodes.filter(n => n.data.user.username === profileInfo.name);
    if (myNotesNodes.length === 0 && isMyProfile) {
        myNotesNodes = allNotesNodes.filter(n => n.data.user.username.includes("Sorawit") || n.data.user.username.includes("Beauty"));
    }
    const myNotesCount = myNotesNodes.length;

    const coverPhotoStyle = isMyProfile 
        ? "background: linear-gradient(to right, rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.1)), url('https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&w=1200&q=80') center/cover;" 
        : "background: linear-gradient(135deg, rgba(254, 93, 159, 0.8), rgba(246, 154, 189, 0.7)), url('https://images.unsplash.com/photo-1518655048521-f130df041f66?auto=format&fit=crop&w=1200&q=80') center/cover;";

    profileHeader.innerHTML = `
        <div class="premium-header-container" style="margin: 0 0 30px 0;">
            <div class="cover-photo" style="${coverPhotoStyle}"></div>
            
            <div class="profile-content-wrapper">
                <div class="avatar-container">
                    <img src="${profileInfo.imageSrc}" alt="Profile Picture" class="avatar-img">
                    <div class="verified-badge" title="Verified Creator"><i class="fa-solid fa-check"></i></div>
                </div>
                
                <h1 class="user-name">${profileInfo.name}</h1>
                
                <div class="user-stats">
                    <span><i class="fa-solid fa-file-lines"></i> ${myNotesCount} โน้ต</span>
                    <span><i class="fa-solid fa-users"></i> 1.2k ผู้ติดตาม</span>
                    <span><i class="fa-solid fa-heart"></i> 4.5k โหวต</span>
                </div>
                
                <p class="user-bio">${profileInfo.bio}</p>
                
                <div class="action-buttons" style="display: flex; gap: 15px; margin-top: 10px;">
                    ${isMyProfile ? `
                    <a href="edit-profile.html" class="btn-premium-edit">
                        <i class="fa-solid fa-pen-to-square"></i> แก้ไขโปรไฟล์
                    </a>
                    ` : `
                    <button class="btn-premium-follow" id="btnFollowToggle">
                        <i class="fa-solid fa-user-plus"></i> ติดตาม
                    </button>
                    <button class="btn-premium-message" onclick="alert('ฟีเจอร์ส่งข้อความกำลังพัฒนา!')">
                        <i class="fa-solid fa-envelope"></i> ข้อความ
                    </button>
                    `}
                </div>
            </div>
        </div>
    `;

    if (!isMyProfile) {
        document.getElementById('tabSavedNotes').style.display = 'none';
        document.getElementById('historySection').style.display = 'none';
        
        // Setup follow toggle functionality
        setTimeout(() => {
            const btnFollow = document.getElementById('btnFollowToggle');
            if(btnFollow) {
                btnFollow.addEventListener('click', function() {
                    this.classList.toggle('following');
                    if(this.classList.contains('following')) {
                        this.innerHTML = '<i class="fa-solid fa-check"></i> กำลังติดตาม';
                    } else {
                        this.innerHTML = '<i class="fa-solid fa-user-plus"></i> ติดตาม';
                    }
                });
            }
        }, 100);
    }
}

function setupTabs() {
    const tabMyNotes = document.getElementById('tabMyNotes');
    const tabSavedNotes = document.getElementById('tabSavedNotes');

    if (!tabMyNotes || !tabSavedNotes) return;

    tabMyNotes.addEventListener('click', () => {
        currentTab = 'my_notes';
        tabMyNotes.classList.add('active');
        tabSavedNotes.classList.remove('active');
        tabMyNotes.style.backgroundColor = 'var(--primary-color)';
        tabMyNotes.style.color = 'white';
        tabSavedNotes.style.backgroundColor = 'white';
        tabSavedNotes.style.color = 'var(--text-main)';
        renderMainGrid();
    });

    tabSavedNotes.addEventListener('click', () => {
        currentTab = 'saved_notes';
        tabSavedNotes.classList.add('active');
        tabMyNotes.classList.remove('active');
        tabSavedNotes.style.backgroundColor = 'var(--primary-color)';
        tabSavedNotes.style.color = 'white';
        tabMyNotes.style.backgroundColor = 'white';
        tabMyNotes.style.color = 'var(--text-main)';
        renderMainGrid();
    });

    // Default style
    tabMyNotes.style.backgroundColor = 'var(--primary-color)';
    tabMyNotes.style.color = 'white';
}

function getFilteredNotes() {
    const allNotesNodes = notesTree.getSortedNotes();

    const urlParams = new URLSearchParams(window.location.search);
    const targetUser = urlParams.get('user');

    // Get current user identity
    let currentUsername = "Guest";
    const savedAuth = localStorage.getItem('currentUser');
    if (savedAuth) currentUsername = JSON.parse(savedAuth).username;
    const savedProfile = localStorage.getItem('noteDropProfile');
    if (savedProfile) currentUsername = JSON.parse(savedProfile).name;

    const queryUser = targetUser || currentUsername;

    if (currentTab === 'my_notes') {
        // Fallback to showing some notes if username doesn't match mock data perfectly
        let myNotes = allNotesNodes.filter(n => n.data.user.username === queryUser);
        if (myNotes.length === 0 && !targetUser) {
            // Mock: show notes containing Sorawit or Beauty
            myNotes = allNotesNodes.filter(n => n.data.user.username.includes("Sorawit") || n.data.user.username.includes("Beauty"));
        }
        return myNotes;
    } else {
        // saved_notes
        return allNotesNodes.filter(n => n.isSaved);
    }
}

function renderMainGrid(notesNodesToRender = null) {
    const grid = document.getElementById('profileMasonryGrid');
    if (!grid) return;
    grid.innerHTML = '';

    const nodes = notesNodesToRender || getFilteredNotes();

    if (nodes.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1 / -1; text-align: center; color: var(--text-muted); padding: 40px;">ไม่มีโน้ตในหมวดหมู่นี้</p>';
        return;
    }

    nodes.forEach(node => {
        const card = createCardElement(node);
        grid.appendChild(card);
    });
}

function renderHistoryGrid() {
    const grid = document.getElementById('historyMasonryGrid');
    const section = document.getElementById('historySection');
    if (!grid || !section) return;

    const urlParams = new URLSearchParams(window.location.search);
    const targetUser = urlParams.get('user');

    // Get current user identity
    let currentUser = "Guest";
    const savedProfile = localStorage.getItem('noteDropProfile');
    if (savedProfile) currentUser = JSON.parse(savedProfile).name;
    else {
        const savedAuth = localStorage.getItem('currentUser');
        if (savedAuth) currentUser = JSON.parse(savedAuth).username;
    }

    const isMyProfile = !targetUser || targetUser === currentUser;

    const recentNodes = historyList.getAll();
    if (recentNodes.length === 0 || !isMyProfile) {
        section.style.display = 'none';
        return;
    }

    section.style.display = 'block';
    grid.innerHTML = '';

    recentNodes.forEach(node => {
        const card = createCardElement(node, true);
        grid.appendChild(card);
    });
}

function createCardElement(node, isHistory = false) {
    const article = document.createElement('article');
    article.className = 'premium-card';
    if (isHistory) article.style.border = '2px dashed var(--amaranth-pink)';

    const note = node.data;

    article.innerHTML = `
        <div class="card-img-wrapper">
            <span class="card-tag-badge"><i class="fa-solid fa-tag"></i> ${note.tag}</span>
            <img src="${note.image || 'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&q=80&w=400'}" class="card-img note-img" style="cursor:zoom-in;" alt="Note thumbnail">
        </div>
        <div class="premium-card-content">
            <h2 class="card-title note-title" style="cursor:pointer;">${note.desc || note.title}</h2>
            <div class="card-actions">
                <button class="action-btn btn-like" style="color: ${node.isLiked ? 'var(--cyclamen)' : '#888'}">
                    <i class="${node.isLiked ? 'fa-solid' : 'fa-regular'} fa-heart"></i> <span class="btn-text">${note.likes || 0} โหวต</span>
                </button>
                <button class="action-btn btn-save" style="color: ${node.isSaved ? 'var(--cyclamen)' : '#888'}">
                    <i class="${node.isSaved ? 'fa-solid' : 'fa-regular'} fa-bookmark"></i> <span class="btn-text">${node.isSaved ? 'เซฟแล้ว' : 'เซฟเก็บไว้'}</span>
                </button>
            </div>
        </div>
    `;

    // Click Image/Title functionality
    const imgElement = article.querySelector('.note-img');
    const titleElement = article.querySelector('.note-title');

    const openViewer = () => {
        if (!isHistory) {
            historyList.addFirst(note);
            // Save to localStorage
            const historyIds = historyList.getAll().map(n => n.data.id);
            localStorage.setItem('noteDropHistory', JSON.stringify(historyIds));
            renderHistoryGrid();
        }
        window.location.href = 'detail.html?id=' + note.id;
    };

    imgElement.addEventListener('click', openViewer);
    titleElement.addEventListener('click', openViewer);

    // Like/Save Interactions
    const btnLike = article.querySelector('.btn-like');
    const btnSave = article.querySelector('.btn-save');

    btnLike.addEventListener('click', (e) => {
        e.stopPropagation();
        node.isLiked = !node.isLiked;
        if (node.isLiked) {
            btnLike.style.color = 'var(--primary-color)';
            btnLike.innerHTML = '<i class="fa-solid fa-heart"></i>';
        } else {
            btnLike.style.color = 'var(--text-muted)';
            btnLike.innerHTML = '<i class="fa-regular fa-heart"></i>';
        }
    });

    btnSave.addEventListener('click', (e) => {
        e.stopPropagation();
        node.isSaved = !node.isSaved;
        if (node.isSaved) {
            btnSave.style.color = 'var(--primary-color)';
            btnSave.innerHTML = '<i class="fa-solid fa-bookmark"></i>';
            alert(`บันทึกโน้ตนี้สำเร็จ!`);
        } else {
            btnSave.style.color = 'var(--text-muted)';
            btnSave.innerHTML = '<i class="fa-regular fa-bookmark"></i>';
        }
        if (currentTab === 'saved_notes') renderMainGrid();
    });

    return article;
}

function setupSearch() {
    const searchInput = document.getElementById('search-input');
    const dropdown = document.getElementById('search-dropdown-results');
    if (!searchInput) return;

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.trim().toLowerCase();
        if (query === "") {
            renderMainGrid(); // Reset
            if (dropdown) dropdown.classList.remove('show');
        } else {
            // Search in BST to update grid
            const allNotesNodes = notesTree.getSortedNotes();
            const filteredNodes = allNotesNodes.filter(n => {
                const searchStr = (n.data.tag + " " + n.data.desc + " " + (n.data.title || "")).toLowerCase();
                return searchStr.includes(query);
            });

            renderMainGrid(filteredNodes);

            if (dropdown) {
                let html = '';
                
                // ค้นหารายวิชา (เหมือนหน้าอื่น)
                if (typeof db !== 'undefined' && db.courses) {
                    const matchedCourses = db.courses.filter(c => c.code.toLowerCase().includes(query) || c.name.toLowerCase().includes(query)).slice(0, 3);
                    matchedCourses.forEach(c => {
                        html += `<a href="main.html" class="search-dropdown-item" style="text-decoration:none;">
                                    <i class="fa-solid fa-book"></i>
                                    <div>
                                        <div class="note-title" style="color: var(--primary-color);">#${c.code}</div>
                                        <div style="font-size: 12px; color: var(--text-muted);">${c.name}</div>
                                    </div>
                                 </a>`;
                    });
                }

                // ค้นหาโน้ต (ใช้ filteredNodes ที่เจอ)
                const topNodes = filteredNodes.slice(0, 3);
                topNodes.forEach(n => {
                    const desc = (n.data.desc || n.data.title).length > 30 ? (n.data.desc || n.data.title).substring(0, 30) + '...' : (n.data.desc || n.data.title);
                    html += `<a href="detail.html?id=${n.data.id}" class="search-dropdown-item" style="text-decoration:none;">
                                <i class="fa-solid fa-file-lines" style="color: var(--primary-color);"></i>
                                <div>
                                    <div class="note-title" style="color: var(--primary-color);">${n.data.tag}</div>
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
        }
    });

    document.addEventListener('click', (e) => {
        if (dropdown && searchInput && !searchInput.contains(e.target) && !dropdown.contains(e.target)) {
            dropdown.classList.remove('show');
        }
    });
}
