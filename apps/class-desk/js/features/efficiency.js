export function render() {
    return `
        <div class="section-grid animate-fade-in">
            <!-- Smart Checklist Card -->
            <div class="card">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
                    <h2 style="font-size: 1.25rem; font-weight: 700;">✅ 스마트 체크리스트</h2>
                    <button class="btn btn-primary" style="font-size: 0.8rem;" onclick="window.features.efficiency.notifyMissing()">
                        <i data-lucide="bell"></i> 미제출 알림
                    </button>
                </div>
                <div class="checklist-container" id="checklist-items">
                    <!-- Items injected here -->
                </div>
                <div style="margin-top: 1rem; display: flex; gap: 0.5rem;">
                    <input type="text" id="new-item-input" placeholder="새로운 할 일 추가 (예: 우유 신청서)">
                    <button class="btn btn-primary" id="add-item-btn"><i data-lucide="plus"></i></button>
                </div>
            </div>

            <!-- Dashboard Widgets Column -->
            <div style="display: flex; flex-direction: column; gap: 1.5rem;">
                <!-- Attendance Widget -->
                <div class="card">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
                        <h2 style="font-size: 1.25rem; font-weight: 700;">📅 AI 출결 관리</h2>
                        <div style="display: flex; gap: 0.5rem;">
                            <button class="btn" style="background: var(--gray-100); font-size: 0.8rem;" onclick="window.features.efficiency.openManager()">
                                <i data-lucide="users"></i> 학생 관리
                            </button>
                            <button class="btn" style="background: var(--gray-100);" onclick="window.features.efficiency.copyNeis()">
                                <i data-lucide="copy"></i> 나이스 복사
                            </button>
                        </div>
                    </div>
                    <div class="attendance-summary" style="display: flex; gap: 1rem; margin-bottom: 1rem;">
                        <div style="flex: 1; background: var(--primary-50); padding: 0.75rem; border-radius: var(--radius-md); text-align: center;">
                            <div style="font-size: 0.8rem; color: var(--primary-700);">출석</div>
                            <div style="font-size: 1.5rem; font-weight: 700; color: var(--primary-600);" id="count-present">0</div>
                        </div>
                        <div style="flex: 1; background: var(--accent-50); padding: 0.75rem; border-radius: var(--radius-md); text-align: center;">
                            <div style="font-size: 0.8rem; color: var(--accent-500);">결석/지각</div>
                            <div style="font-size: 1.5rem; font-weight: 700; color: var(--accent-500);" id="count-absent">0</div>
                        </div>
                    </div>
                    <ul id="student-attendance-list" style="list-style: none; max-height: 200px; overflow-y: auto;">
                        <!-- Student list injected -->
                    </ul>
                </div>

                <!-- Today's Menu Widget -->
                <div class="card" style="background: linear-gradient(135deg, #fff7ed 0%, #fff 100%);">
                    <div style="display: flex; justify-content: space-between; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem;">
                        <h2 style="font-size: 1.25rem; font-weight: 700;">🍱 오늘의 급식 (<span id="lunch-school-name">금천초등학교</span>)</h2>
                        <button class="btn" style="background: var(--gray-100); font-size: 0.78rem;" onclick="window.features.efficiency.openSchoolSettings()">학교 변경</button>
                    </div>
                    <p id="school-lunch-menu" style="color: var(--gray-500); font-size: 0.9rem; white-space: pre-line;">
                        <span class="loading-spinner">급식 정보 불러오는 중...</span>
                    </p>
                    <p id="lunch-meta" style="color: var(--gray-400); font-size: 0.78rem; margin-top: 0.4rem;"></p>
                </div>
            </div>
        </div>

        <!-- Student Management Modal -->
        <div id="student-modal" style="display: none; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); z-index: 1000; align-items: center; justify-content: center;">
            <div style="background: white; padding: 2rem; border-radius: 1rem; width: 90%; max-width: 400px; max-height: 80vh; overflow-y: auto;">
                <h3 style="margin-bottom: 1rem; font-size: 1.2rem; font-weight: 700;">학생 명단 관리</h3>
                <div style="display: flex; gap: 0.5rem; margin-bottom: 1rem;">
                    <input type="text" id="new-student-name" placeholder="이름 입력" style="flex: 1; padding: 0.5rem; border: 1px solid var(--gray-200); border-radius: 0.5rem;">
                    <button class="btn btn-primary" onclick="window.features.efficiency.addStudent()">추가</button>
                </div>
                <ul id="manager-student-list" style="list-style: none; display: flex; flex-direction: column; gap: 0.5rem;">
                    <!-- List -->
                </ul>
                <button class="btn" style="width: 100%; margin-top: 1rem; border: 1px solid var(--gray-300);" onclick="window.features.efficiency.closeManager()">닫기</button>
            </div>
        </div>

        <!-- School Code Settings Modal -->
        <div id="lunch-school-modal" style="display: none; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); z-index: 1000; align-items: center; justify-content: center;">
            <div style="background: white; padding: 2rem; border-radius: 1rem; width: 90%; max-width: 420px;">
                <h3 style="margin-bottom: 0.5rem; font-size: 1.2rem; font-weight: 700;">급식 학교 설정</h3>
                <p style="font-size: 0.82rem; color: var(--gray-500); margin-bottom: 1rem; line-height: 1.5;">
                    나이스 교육정보 공개 포털(open.neis.go.kr)의 학교정보에서 시도교육청 코드와 학교 코드를 확인할 수 있습니다. (예: 전남 Q10)<br>
                    바꾼 설정은 이 브라우저에만 저장됩니다.
                </p>
                <label style="display: block; font-size: 0.8rem; font-weight: 600; margin-bottom: 0.3rem;">시도교육청 코드</label>
                <input type="text" id="lunch-office-code" placeholder="예: Q10" style="width: 100%; padding: 0.5rem; border: 1px solid var(--gray-200); border-radius: 0.5rem; margin-bottom: 0.75rem;">
                <label style="display: block; font-size: 0.8rem; font-weight: 600; margin-bottom: 0.3rem;">학교 코드 (SD_SCHUL_CODE)</label>
                <input type="text" id="lunch-school-code" inputmode="numeric" placeholder="예: 8532033" style="width: 100%; padding: 0.5rem; border: 1px solid var(--gray-200); border-radius: 0.5rem; margin-bottom: 0.75rem;">
                <label style="display: block; font-size: 0.8rem; font-weight: 600; margin-bottom: 0.3rem;">표시할 학교 이름</label>
                <input type="text" id="lunch-school-name-input" placeholder="예: 금천초등학교" style="width: 100%; padding: 0.5rem; border: 1px solid var(--gray-200); border-radius: 0.5rem; margin-bottom: 1rem;">
                <div style="display: flex; gap: 0.5rem;">
                    <button class="btn btn-primary" style="flex: 1;" onclick="window.features.efficiency.saveSchoolSettings()">저장하고 다시 불러오기</button>
                    <button class="btn" style="border: 1px solid var(--gray-300);" onclick="window.features.efficiency.closeSchoolSettings()">닫기</button>
                </div>
            </div>
        </div>
    `;
}

export function init() {
    // Expose logic to global scope
    window.features = window.features || {};
    window.features.efficiency = {
        notifyMissing: () => alert('미제출 학생 3명에게 알림을 발송했습니다!'),
        copyNeis: () => {
            const absentList = students.filter(s => s.status !== 'present').map(s => s.name).join(', ');
            const text = absentList ? `결석: ${absentList}` : '전원 출석';
            navigator.clipboard.writeText(`3월 4일 출결: ${text}`);
            alert(`클립보드에 복사되었습니다: ${text}`);
        },
        toggleAttendance: (id) => {
            const student = students.find(s => s.id === id);
            if (student) {
                student.status = student.status === 'present' ? 'absent' : 'present';
                renderAttendance();
            }
        },
        toggleCheck: (id) => {
            const item = checklistItems.find(i => i.id === id);
            if (item) {
                item.done = !item.done;
                renderChecklist();
            }
        },
        // Manager Functions
        openManager: () => {
            document.getElementById('student-modal').style.display = 'flex';
            renderManagerList();
        },
        closeManager: () => {
            document.getElementById('student-modal').style.display = 'none';
        },
        addStudent: () => {
            const input = document.getElementById('new-student-name');
            const name = input.value.trim();
            if (name) {
                const newId = students.length > 0 ? Math.max(...students.map(s => s.id)) + 1 : 1;
                students.push({ id: newId, name: name, status: 'present', points: 0 });
                saveStudents();
                input.value = '';
                renderManagerList();
                renderAttendance();
            }
        },
        removeStudent: (id) => {
            if (confirm('정말 삭제하시겠습니까?')) {
                students = students.filter(s => s.id !== id);
                saveStudents();
                renderManagerList();
                renderAttendance();
            }
        },
        // Lunch School Settings
        openSchoolSettings: () => {
            const config = getSchoolConfig();
            document.getElementById('lunch-office-code').value = config.officeCode;
            document.getElementById('lunch-school-code').value = config.schoolCode;
            document.getElementById('lunch-school-name-input').value = config.schoolName;
            document.getElementById('lunch-school-modal').style.display = 'flex';
        },
        closeSchoolSettings: () => {
            document.getElementById('lunch-school-modal').style.display = 'none';
        },
        saveSchoolSettings: () => {
            const officeCode = document.getElementById('lunch-office-code').value.trim().toUpperCase();
            const schoolCode = document.getElementById('lunch-school-code').value.trim();
            const schoolName = document.getElementById('lunch-school-name-input').value.trim() || '우리 학교';
            if (!officeCode || !/^[A-Z0-9]+$/.test(officeCode) || !/^[0-9]+$/.test(schoolCode)) {
                alert('시도교육청 코드(예: Q10)와 학교 코드(숫자)를 확인해 주세요.');
                return;
            }
            saveSchoolConfig({ officeCode, schoolCode, schoolName });
            document.getElementById('lunch-school-modal').style.display = 'none';
            fetchLunchMenu();
        }
    };

    // --- State & Persistence ---
    let checklistItems = [
        { id: 1, text: '가정통신문 제출', done: true },
        { id: 2, text: '우유 급식 신청서', done: false },
        { id: 3, text: '실내화 가져오기', done: false },
    ];

    let students = [];

    const loadStudents = () => {
        const stored = localStorage.getItem('studentList');
        if (stored) {
            students = JSON.parse(stored);
        } else {
            // Default Demo Data
            students = Array.from({ length: 5 }, (_, i) => ({
                id: i + 1,
                name: `학생 ${i + 1}`,
                status: 'present',
                points: 0
            }));
            localStorage.setItem('studentList', JSON.stringify(students));
        }
    };

    const saveStudents = () => {
        localStorage.setItem('studentList', JSON.stringify(students));
    };

    // Load Data
    loadStudents();

    // --- Render Functions ---
    const renderChecklist = () => {
        const container = document.getElementById('checklist-items');
        if (!container) return;
        container.innerHTML = checklistItems.map(item => `
            <div style="display: flex; align-items: center; gap: 0.75rem; padding: 0.5rem 0; border-bottom: 1px solid var(--gray-100);">
                <div 
                    onclick="window.features.efficiency.toggleCheck(${item.id})"
                    style="
                        width: 20px; height: 20px; border-radius: 4px; border: 2px solid ${item.done ? 'var(--primary-500)' : 'var(--gray-300)'};
                        background: ${item.done ? 'var(--primary-500)' : 'white'}; display: flex; align-items: center; justify-content: center;
                        cursor: pointer; transition: all 0.2s;
                    "
                >
                    ${item.done ? '<i data-lucide="check" style="color: white; width: 14px;"></i>' : ''}
                </div>
                <span style="flex: 1; text-decoration: ${item.done ? 'line-through' : 'none'}; color: ${item.done ? 'var(--gray-400)' : 'var(--gray-800)'};">
                    ${item.text}
                </span>
                <span style="font-size: 0.8rem; color: var(--danger); font-weight: 500; display: ${item.done ? 'none' : 'block'};">
                    미제출
                </span>
            </div>
        `).join('');
        if (window.lucide) lucide.createIcons();
    };

    const renderAttendance = () => {
        const list = document.getElementById('student-attendance-list');
        if (!list) return;
        list.innerHTML = students.map(s => `
            <li style="display: flex; justify-content: space-between; padding: 0.5rem; border-bottom: 1px dashed var(--gray-100);">
                <span>${s.name}</span>
                <button 
                    onclick="window.features.efficiency.toggleAttendance(${s.id})"
                    style="
                        padding: 0.2rem 0.6rem; border-radius: 999px; font-size: 0.75rem; border: none; cursor: pointer;
                        background: ${s.status === 'present' ? 'var(--primary-100)' : 'var(--accent-100)'};
                        color: ${s.status === 'present' ? 'var(--primary-700)' : 'var(--accent-600)'};
                    "
                >
                    ${s.status === 'present' ? '출석' : '결석'}
                </button>
            </li>
        `).join('');

        // Update stats
        document.getElementById('count-present').innerText = students.filter(s => s.status === 'present').length;
        document.getElementById('count-absent').innerText = students.filter(s => s.status !== 'present').length;
    };

    const renderManagerList = () => {
        const list = document.getElementById('manager-student-list');
        if (!list) return;
        list.innerHTML = students.map(s => `
            <li style="display: flex; justify-content: space-between; align-items: center; padding: 0.5rem; background: var(--gray-50); border-radius: 0.5rem;">
                <span>${s.name}</span>
                <button onclick="window.features.efficiency.removeStudent(${s.id})" style="color: var(--danger); background: none; border: none; cursor: pointer;">
                    <i data-lucide="trash-2" style="width: 16px;"></i>
                </button>
            </li>
        `).join('');
        if (window.lucide) lucide.createIcons();
    };

    // --- Lunch School Config (public NEIS codes only, stored in this browser) ---
    const SCHOOL_STORAGE_KEY = 'classDeskLunchSchool';
    // 금천초등학교(전남 나주) — NEIS schoolInfo 기준: Q10 / 8532033
    const DEFAULT_SCHOOL = { officeCode: 'Q10', schoolCode: '8532033', schoolName: '금천초등학교' };

    function getSchoolConfig() {
        try {
            const stored = localStorage.getItem(SCHOOL_STORAGE_KEY);
            if (stored) {
                const parsed = JSON.parse(stored);
                if (parsed && parsed.officeCode && parsed.schoolCode) {
                    return {
                        officeCode: String(parsed.officeCode),
                        schoolCode: String(parsed.schoolCode),
                        schoolName: parsed.schoolName || '우리 학교'
                    };
                }
            }
        } catch (e) { /* 저장값이 손상되면 기본값 사용 */ }
        return { ...DEFAULT_SCHOOL };
    }

    function saveSchoolConfig(config) {
        try { localStorage.setItem(SCHOOL_STORAGE_KEY, JSON.stringify(config)); } catch (e) { /* 무시 */ }
    }

    // Menu Fetcher Logic
    async function fetchLunchMenu() {
        const menuDisplay = document.getElementById('school-lunch-menu');
        const metaDisplay = document.getElementById('lunch-meta');
        const nameDisplay = document.getElementById('lunch-school-name');
        if (!menuDisplay) return;

        const config = getSchoolConfig();
        if (nameDisplay) nameDisplay.textContent = config.schoolName;

        const now = new Date();
        const yyyy = now.getFullYear();
        const mm = String(now.getMonth() + 1).padStart(2, '0');
        const dd = String(now.getDate()).padStart(2, '0');
        const dateStr = `${yyyy}${mm}${dd}`;
        const prettyDate = `${yyyy}. ${Number(mm)}. ${Number(dd)}.`;

        if (metaDisplay) metaDisplay.textContent = `${config.schoolName} · ${prettyDate} · 교육청 코드 ${config.officeCode} / 학교 코드 ${config.schoolCode}`;
        menuDisplay.innerHTML = '<span class="loading-spinner">급식 정보 불러오는 중...</span>';

        // NEIS Open API (public meal data only)
        const API_URL = `https://open.neis.go.kr/hub/mealServiceDietInfo?Type=json&ATPT_OFCDC_SC_CODE=${encodeURIComponent(config.officeCode)}&SD_SCHUL_CODE=${encodeURIComponent(config.schoolCode)}&MLSV_YMD=${dateStr}`;

        try {
            const response = await fetch(API_URL);
            if (!response.ok) throw new Error('HTTP ' + response.status);
            const data = await response.json();
            const block = data && data.mealServiceDietInfo;

            if (block && block[1] && block[1].row && block[1].row.length > 0) {
                const rows = block[1].row;
                const lunch = rows.find(r => r.MMEAL_SC_NM === '중식') || rows[0];
                const cleanMenu = String(lunch.DDISH_NM || '')
                    .replace(/<br\s*\/?>/gi, ', ')
                    .replace(/\([0-9\.]+\)/g, '')
                    .replace(/\s+/g, ' ')
                    .replace(/,\s*,/g, ',')
                    .replace(/,\s*$/, '')
                    .trim();
                const calories = lunch.CAL_INFO ? String(lunch.CAL_INFO).split('\n')[0].trim() : '';
                menuDisplay.innerText = cleanMenu || '오늘은 급식 정보가 없습니다. (휴일·방학)';
                if (calories && metaDisplay) metaDisplay.textContent += ` · ${calories}`;
            } else {
                menuDisplay.innerText = '오늘은 급식 정보가 없습니다. (주말·휴일·방학일 수 있습니다)\n학교가 다르면 위의 ‘학교 변경’에서 학교 코드를 확인해 주세요.';
            }
        } catch (err) {
            console.error('Menu Fetch Error', err);
            menuDisplay.innerText = '급식 정보를 불러오지 못했습니다. 인터넷 연결을 확인하거나 위의 ‘학교 변경’에서 학교 코드를 확인해 주세요.';
        }
    }

    // Event Listeners
    document.getElementById('add-item-btn').addEventListener('click', () => {
        const input = document.getElementById('new-item-input');
        if (input.value.trim()) {
            checklistItems.push({ id: Date.now(), text: input.value, done: false });
            input.value = '';
            renderChecklist();
        }
    });

    // Initial Render (정의가 모두 끝난 뒤에 실행)
    renderChecklist();
    renderAttendance();
    fetchLunchMenu();
}
