// จำลองฐานข้อมูล (Mock Database) ไว้ในไฟลนี้ เพื่อให้ต่อหน้าอื่นได้ง่ายด้วย

const db = {
    // 1. ข้อมูลโครงสร้างมหาวิทยาลัย
    universityStructure: {
        'คณะเทคโนโลยีสารสนเทศ': [
            'วิศวกรรมคอมพิวเตอร์',
            'วิทยาการคอมพิวเตอร์และนวัตกรรมการพัฒนาซอฟต์แวร์',
            'เทคโนโลยีสารสนเทศและการสื่อสาร'
        ],
        'คณะบริหารธุรกิจ': [
            'การจัดการธุรกิจดิจิทัล',
            'การตลาดดิจิทัล',
            'ธุรกิจระหว่างประเทศ',
            'การบริหารคนและองค์การ'
        ],
        'วิทยาลัยโลจิสติกส์และซัพพลายเชน': [
            'การจัดการโลจิสติกส์และโซ่อุปทาน'
        ],
        'คณะบัญชี': [
            'บัญชี'
        ],
        'คณะนิเทศศาสตร์': [
            'สื่อดิจิทัลและการสร้างสรรค์',
            'ภาพยนตร์และสื่อดิจิทัล',
            'ศิลปะการแสดง'
        ],
        'คณะดิจิทัลมีเดีย': [
            'ดิจิทัลอาร์ตส์',
            'คอมพิวเตอร์แอนิเมชันและวิชวลเอฟเฟกต์',
            'การออกแบบอินเทอร์แอคทีฟและเกม'
        ],
        'วิทยาลัยการท่องเที่ยวและการบริการ': [
            'การจัดการธุรกิจการบิน',
            'การจัดการการท่องเที่ยวและอีเวนต์',
            'การจัดการโรงแรมและไมซ์'
        ],
        'คณะวิศวกรรมศาสตร์': [
            'วิศวกรรมโยธา',
            'วิศวกรรมไฟฟ้า',
            'วิศวกรรมเครื่องกล',
            'วิศวกรรมอุตสาหการ'
        ],
        'คณะนิติศาสตร์': [
            'นิติศาสตร์'
        ]
    },

    // 2. ข้อมูลรายวิชา
    courses: [
        { id: 'c1', code: 'CSI103', name: 'คณิตศาสตร์เพื่อการคิดวิเคราะห์', faculty: 'คณะเทคโนโลยีสารสนเทศ', major: 'วิทยาการคอมพิวเตอร์และนวัตกรรมการพัฒนาซอฟต์แวร์', year: '1' },
        { id: 'c2', code: 'CSI104', name: 'สถิติและความน่าจะเป็น', faculty: 'คณะเทคโนโลยีสารสนเทศ', major: 'วิทยาการคอมพิวเตอร์และนวัตกรรมการพัฒนาซอฟต์แวร์', year: '1' },
        { id: 'c3', code: 'CSI105', name: 'ขั้นตอนวิธีและการแก้ปัญหาปัญญาประดิษฐ์', faculty: 'คณะเทคโนโลยีสารสนเทศ', major: 'วิทยาการคอมพิวเตอร์และนวัตกรรมการพัฒนาซอฟต์แวร์', year: '1' },
        { id: 'c4', code: 'UID10167', name: 'ดิจิทัลเพื่อชีวิตสมัยใหม่', faculty: 'คณะเทคโนโลยีสารสนเทศ', major: 'วิทยาการคอมพิวเตอร์และนวัตกรรมการพัฒนาซอฟต์แวร์', year: '1' },
        { id: 'c5', code: 'USC10567', name: 'ผู้ประกอบการเพื่อสังคม', faculty: 'คณะเทคโนโลยีสารสนเทศ', major: 'วิทยาการคอมพิวเตอร์และนวัตกรรมการพัฒนาซอฟต์แวร์', year: '1' },
        { id: 'c6', code: 'USM12467', name: 'คณิตศาสตร์และสถิติ', faculty: 'คณะเทคโนโลยีสารสนเทศ', major: 'วิทยาการคอมพิวเตอร์และนวัตกรรมการพัฒนาซอฟต์แวร์', year: '1' },
        
        // --- ข้อมูลวิชาที่เพิ่มใหม่ ---
        // IT - วิทยาการคอมพิวเตอร์ (ปี 2-4)
        { id: 'c7', code: 'CSI201', name: 'โครงสร้างข้อมูลและอัลกอริทึม', faculty: 'คณะเทคโนโลยีสารสนเทศ', major: 'วิทยาการคอมพิวเตอร์และนวัตกรรมการพัฒนาซอฟต์แวร์', year: '2' },
        { id: 'c8', code: 'CSI202', name: 'การออกแบบและวิเคราะห์ระบบ', faculty: 'คณะเทคโนโลยีสารสนเทศ', major: 'วิทยาการคอมพิวเตอร์และนวัตกรรมการพัฒนาซอฟต์แวร์', year: '2' },
        { id: 'c9', code: 'CSI301', name: 'วิศวกรรมซอฟต์แวร์เบื้องต้น', faculty: 'คณะเทคโนโลยีสารสนเทศ', major: 'วิทยาการคอมพิวเตอร์และนวัตกรรมการพัฒนาซอฟต์แวร์', year: '3' },
        { id: 'c10', code: 'CSI401', name: 'โครงงานวิจัยทางวิทยาการคอมพิวเตอร์', faculty: 'คณะเทคโนโลยีสารสนเทศ', major: 'วิทยาการคอมพิวเตอร์และนวัตกรรมการพัฒนาซอฟต์แวร์', year: '4' },
        
        // IT - วิศวกรรมคอมพิวเตอร์
        { id: 'c11', code: 'CPE101', name: 'ตรรกศาสตร์ดิจิทัล', faculty: 'คณะเทคโนโลยีสารสนเทศ', major: 'วิศวกรรมคอมพิวเตอร์', year: '1' },
        { id: 'c12', code: 'CPE102', name: 'วงจรไฟฟ้ากระแสตรง', faculty: 'คณะเทคโนโลยีสารสนเทศ', major: 'วิศวกรรมคอมพิวเตอร์', year: '1' },
        { id: 'c13', code: 'CPE201', name: 'สถาปัตยกรรมคอมพิวเตอร์', faculty: 'คณะเทคโนโลยีสารสนเทศ', major: 'วิศวกรรมคอมพิวเตอร์', year: '2' },
        
        // คณะบริหารธุรกิจ
        { id: 'c14', code: 'MGT101', name: 'หลักการจัดการ', faculty: 'คณะบริหารธุรกิจ', major: 'การจัดการธุรกิจดิจิทัล', year: '1' },
        { id: 'c15', code: 'MKT201', name: 'พฤติกรรมผู้บริโภคยุคดิจิทัล', faculty: 'คณะบริหารธุรกิจ', major: 'การตลาดดิจิทัล', year: '2' },
        { id: 'c16', code: 'INT301', name: 'เศรษฐศาสตร์การค้าระหว่างประเทศ', faculty: 'คณะบริหารธุรกิจ', major: 'ธุรกิจระหว่างประเทศ', year: '3' },
        
        // คณะบัญชี
        { id: 'c17', code: 'ACC101', name: 'การบัญชีการเงิน', faculty: 'คณะบัญชี', major: 'บัญชี', year: '1' },
        { id: 'c18', code: 'ACC201', name: 'การบัญชีเพื่อการจัดการ', faculty: 'คณะบัญชี', major: 'บัญชี', year: '2' },
        
        // คณะนิเทศศาสตร์
        { id: 'c19', code: 'COM101', name: 'ความรู้เบื้องต้นเกี่ยวกับการสื่อสาร', faculty: 'คณะนิเทศศาสตร์', major: 'สื่อดิจิทัลและการสร้างสรรค์', year: '1' },
        { id: 'c20', code: 'FLM201', name: 'การผลิตภาพยนตร์สั้น', faculty: 'คณะนิเทศศาสตร์', major: 'ภาพยนตร์และสื่อดิจิทัล', year: '2' },
        
        // คณะดิจิทัลมีเดีย
        { id: 'c21', code: 'ART101', name: 'การวาดเส้นเพื่อการออกแบบ', faculty: 'คณะดิจิทัลมีเดีย', major: 'ดิจิทัลอาร์ตส์', year: '1' },
        { id: 'c22', code: 'ANI201', name: 'แอนิเมชัน 3 มิติพื้นฐาน', faculty: 'คณะดิจิทัลมีเดีย', major: 'คอมพิวเตอร์แอนิเมชันและวิชวลเอฟเฟกต์', year: '2' },
        
        // วิศวกรรมศาสตร์
        { id: 'c23', code: 'ENG101', name: 'ฟิสิกส์วิศวกรรม', faculty: 'คณะวิศวกรรมศาสตร์', major: 'วิศวกรรมโยธา', year: '1' },
        { id: 'c24', code: 'ENG102', name: 'แคลคูลัสสำหรับวิศวกร', faculty: 'คณะวิศวกรรมศาสตร์', major: 'วิศวกรรมไฟฟ้า', year: '1' },
    ],

    // 3. ข้อมูลของ Tags ทั้งหมด
    tags: [
        { id: 'all', name: 'ทั้งหมด', isActive: true },
        { id: 'csi103', name: '#CSI103', isActive: false },
        { id: 'usm12467', name: '#USM12467', isActive: false },
        { id: 'gec11467', name: '#GEC11467', isActive: false },
        { id: 'ulc10467', name: '#ULC10467', isActive: false },
        { id: 'uid10167', name: '#UID10167', isActive: false },
        { id: 'csi104', name: '#CSI104', isActive: false },
        { id: 'gsc154', name: '#GSC154', isActive: false }
    ],

    // 4. ข้อมูลของ Notes (โพสต์ต่างๆ)
    notes: [
        {
            id: 'n1',
            courseId: 'c1', // CSI103
            image: "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&q=80&w=400",
            images: [
                "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=600&q=80"
            ],
            comments: [
                { id: 101, user: { username: "Nong.Som", profileImage: "https://via.placeholder.com/40/EED7DA/FE5D9F" }, text: "ขอบคุณกระดาษโน้ตมากๆ เลยครับ สรุปเข้าใจง่ายสุดๆ สอบผ่านแน่นอน!", time: "2 ชั่วโมงที่แล้ว" }
            ],
            tag: "#CSI103",
            desc: "สรุปคณิตศาสตร์แบบง่ายๆ ลายมืออ่านง่าย...",
            user: { username: "Beauty_เจ้าของสวนอ้อย", profileImage: "https://ui-avatars.com/api/?name=Beauty&background=random" },
            isFavorite: false,
            isBookmarked: true,
            likes: 12,
            difficulty: "ง่าย",
            views: 120
        },
        {
            id: 'n2',
            courseId: 'c6', // USM12467 (แทน CSI104 ใน mock เดิม)
            image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=400",
            images: [],
            comments: [],
            tag: "#USM12467",
            desc: "สรุปคณิตบท Limits เข้าใจได้ใน 10 นาที",
            user: { username: "Michul", profileImage: "https://ui-avatars.com/api/?name=Michul&background=random" },
            isFavorite: true,
            isBookmarked: false,
            likes: 45,
            difficulty: "ยาก",
            views: 340
        },
        {
            id: 'n3',
            courseId: 'c4', // UID10167
            image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&q=80&w=400",
            images: [],
            comments: [],
            tag: "#UID10167",
            desc: "สรุปบทเรียนดิจิทัลเพื่อชีวิตสมัยใหม่",
            user: { username: "KanyeWantsYou", profileImage: "https://ui-avatars.com/api/?name=Kanye&background=random" },
            isFavorite: false,
            isBookmarked: true,
            likes: 8,
            difficulty: "ปานกลาง",
            views: 56
        },
        {
            id: 'n4',
            courseId: 'c6', // USM12467
            image: "https://images.unsplash.com/photo-1456324504439-367cee3b3c32?auto=format&fit=crop&q=80&w=400",
            images: [],
            comments: [],
            tag: "#USM12467",
            desc: "สรุปบทเรียนปลายภาค แบบเจาะลึก",
            user: { username: "CharlieKK", profileImage: "https://ui-avatars.com/api/?name=Charlie&background=random" },
            isFavorite: true,
            isBookmarked: false,
            likes: 30,
            difficulty: "ปานกลาง",
            views: 210
        },
        {
            id: 'n5',
            courseId: null, // ไม่มีในวิชาเฉพาะ
            image: null,
            images: [],
            comments: [
                { id: 601, user: { username: "ChillingDay", profileImage: "https://via.placeholder.com/40" }, text: "จริงด้วยครับ อาจารย์ให้ความสำคัญกับการมีส่วนร่วมในคลาสสุดๆ 😭", time: "12 นาทีที่แล้ว" }
            ],
            tag: "#GEC11467",
            desc: "มารีวิววิชา GEC11467 ครับ: วิชานี้อาจารย์ใจดีมาก เน้นการเข้าเรียนและการคิดวิเคราะห์จากกรณีศึกษา เก็บ A ไม่ยาก!",
            user: { username: "Dek_Nerd", profileImage: "https://via.placeholder.com/80/EED7DA/FE5D9F" },
            isFavorite: false,
            isBookmarked: false,
            likes: 15,
            difficulty: "ง่าย",
            views: 89
        },
        // --- โน้ตใหม่ที่เพิ่มมา ---
        {
            id: 'n6',
            courseId: 'c7', // CSI201
            image: "https://images.unsplash.com/photo-1555099962-4199c345e5dd?auto=format&fit=crop&q=80&w=400",
            images: [],
            comments: [],
            tag: "#CSI201",
            desc: "สรุป Data Structures (Linked List, Stack, Queue) อ่านคืนเดียวก่อนสอบ!",
            user: { username: "Sorawit.Dev", profileImage: "https://ui-avatars.com/api/?name=Sorawit&background=random" },
            isFavorite: true,
            isBookmarked: true,
            likes: 104,
            difficulty: "ปานกลาง",
            views: 450
        },
        {
            id: 'n7',
            courseId: 'c11', // CPE101
            image: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?auto=format&fit=crop&q=80&w=400",
            images: [],
            comments: [],
            tag: "#CPE101",
            desc: "โน้ต Digital Logic Gates พร้อมทริคจำ Truth Table แบบเร็วๆ",
            user: { username: "Elec_Boy", profileImage: "https://ui-avatars.com/api/?name=Elec&background=random" },
            isFavorite: false,
            isBookmarked: false,
            likes: 23,
            difficulty: "ยาก",
            views: 110
        },
        {
            id: 'n8',
            courseId: 'c14', // MGT101
            image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=400",
            images: [],
            comments: [],
            tag: "#MGT101",
            desc: "สรุปหลักการจัดการ SWOT Analysis และ PESTEL เอาไปใช้สอบเขียนได้เลย",
            user: { username: "Business_Girl", profileImage: "https://ui-avatars.com/api/?name=Bus&background=random" },
            isFavorite: false,
            isBookmarked: true,
            likes: 56,
            difficulty: "ง่าย",
            views: 320
        },
        {
            id: 'n9',
            courseId: 'c21', // ART101
            image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=400",
            images: [],
            comments: [],
            tag: "#ART101",
            desc: "เทคนิคการวาด Perspective 1-2-3 จุด เข้าใจง่ายภายใน 5 หน้า",
            user: { username: "Artsy_Dek", profileImage: "https://ui-avatars.com/api/?name=Arts&background=random" },
            isFavorite: true,
            isBookmarked: true,
            likes: 89,
            difficulty: "ปานกลาง",
            views: 560
        },
        {
            id: 'n10',
            courseId: 'c17', // ACC101
            image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=400",
            images: [],
            comments: [],
            tag: "#ACC101",
            desc: "สรุปเดบิต-เครดิต จำหลักการบัญชีเบื้องต้น ไม่หลงไม่งงแน่นอน",
            user: { username: "NumNum", profileImage: "https://ui-avatars.com/api/?name=Num&background=random" },
            isFavorite: false,
            isBookmarked: false,
            likes: 12,
            difficulty: "ยาก",
            views: 75
        }
    ]
};
