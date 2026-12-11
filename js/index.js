if (localStorage.getItem('isLoggedIn') !== 'true') {
    window.location.href = 'user/login.html';
}

let currentUser = null;
const userData = localStorage.getItem('currentUser');
if (userData) {
    try {
        currentUser = JSON.parse(userData);
    } catch (e) {
        currentUser = null;
    }
}

const themes = [
    { name: 'light',   icon: '<i class="bi bi-moon-stars-fill"></i>', label: '浅色' },
    { name: 'dark',    icon: '<i class="bi bi-sun-fill"></i>',        label: '深色' },
    { name: 'ocean',   icon: '<i class="bi bi-droplet-fill"></i>',    label: '海洋' },
    { name: 'forest',  icon: '<i class="bi bi-tree-fill"></i>',       label: '森林' },
    { name: 'sunset',  icon: '<i class="bi bi-brightness-low-fill"></i>', label: '落日' }
];

function applyTheme(themeName) {
    document.documentElement.setAttribute('data-theme', themeName);
}

function toggleTheme() {
    const saved = localStorage.getItem('theme') || 'light';
    const idx = themes.findIndex(function (t) { return t.name === saved; });
    const next = themes[(idx + 1) % themes.length].name;
    applyTheme(next);
    localStorage.setItem('theme', next);
    const btn = document.getElementById('theme_toggle');
    if (btn) {
        const t = themes.find(function (x) { return x.name === next; });
        btn.innerHTML = t.icon + ' ' + t.label;
    }
}

const savedTheme = localStorage.getItem('theme') || 'light';
applyTheme(savedTheme);

function logout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('currentUser');
    window.location.href = 'user/login.html';
}

(function ensureCompleteUser() {
    if (!currentUser || !currentUser.username) return;
    if (currentUser.registerTime) return;
    const usersRaw = localStorage.getItem('users');
    let foundTime = null;
    if (usersRaw) {
        try {
            const users = JSON.parse(usersRaw);
            const record = users.find(function (u) { return u.username === currentUser.username; });
            if (record && record.registerTime) foundTime = record.registerTime;
        } catch (e) {}
    }
    if (!foundTime) {
        foundTime = new Date().toLocaleString('zh-CN');
    }
    currentUser.registerTime = foundTime;
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
})();

function renderProfileInfo() {
    const nameEl = document.getElementById('info_username');
    const timeEl = document.getElementById('info_register');
    const setNameEl = document.getElementById('set_username');
    if (!nameEl && !timeEl && !setNameEl) return; 
    if (currentUser && currentUser.username) {
        if (nameEl) nameEl.textContent = currentUser.username;
        if (timeEl) timeEl.textContent = currentUser.registerTime || '未记录';
        if (setNameEl) setNameEl.value = currentUser.username;
    } else {
        if (nameEl) nameEl.textContent = '未登录';
        if (timeEl) timeEl.textContent = '--';
    }
}

function renderNavbarUser() {
    const userBox = document.getElementById('navbar_user');
    if (!userBox) return;

    if (currentUser && currentUser.username) {
        userBox.innerHTML =
            '<ul class="navbar-nav align-items-lg-center ms-auto">' +
                '<li class="nav-item me-3">' +
                    '<span class="navbar-text"><i class="bi bi-person-circle me-1"></i>' +
                    '你好，' + currentUser.username + '</span>' +
                '</li>' +
                '<li class="nav-item me-2 mb-2 mb-lg-0">' +
                    '<button id="theme_toggle" class="btn btn-outline-secondary w-100 w-lg-auto" onclick="toggleTheme()">' +
                        (function () {
                            var s = localStorage.getItem('theme') || 'light';
                            var t = themes.find(function (x) { return x.name === s; });
                            return (t ? t.icon + ' ' + t.label : '');
                        })() +
                    '</button>' +
                '</li>' +
                '<li class="nav-item me-2 mb-2 mb-lg-0">' +
                    '<button class="btn btn-outline-primary w-100 w-lg-auto" onclick="logout()">' +
                        '<i class="bi bi-box-arrow-right"></i> 退出登录' +
                    '</button>' +
                '</li>' +
            '</ul>';
    } else {
        userBox.innerHTML =
            '<ul class="navbar-nav align-items-lg-center ms-auto">' +
                '<li class="nav-item me-2 mb-2 mb-lg-0">' +
                    '<button id="theme_toggle" class="btn btn-outline-secondary w-100 w-lg-auto" onclick="toggleTheme()">' +
                        '<i class="bi bi-palette"></i> 主题' +
                    '</button>' +
                '</li>' +
                '<li class="nav-item mb-2 mb-lg-0">' +
                    '<a class="btn btn-primary w-100 w-lg-auto" href="user/login.html">' +
                        '<i class="bi bi-box-arrow-in-right"></i> 登录' +
                    '</a>' +
                '</li>' +
            '</ul>';
    }
}

function getFavorites() {
    try {
        return JSON.parse(localStorage.getItem('favorites') || '[]');
    } catch (e) {
        return [];
    }
}

function saveFavorites(list) {
    localStorage.setItem('favorites', JSON.stringify(list));
}

function isFavorited(articleId) {
    var list = getFavorites();
    return list.some(function (f) { return String(f.id) === String(articleId); });
}

function toggleFavorite(articleId, title, category, date) {
    var list = getFavorites();
    var idx = list.findIndex(function (f) { return String(f.id) === String(articleId); });
    if (idx !== -1) {
        list.splice(idx, 1);
    } else {
        list.push({ id: String(articleId), title: title, category: category, date: date });
    }
    saveFavorites(list);
    return isFavorited(articleId);
}

function getCourseProgress() {
    try {
        return JSON.parse(localStorage.getItem('courseProgress') || '{}');
    } catch (e) {
        return {};
    }
}

function saveCourseProgress(data) {
    localStorage.setItem('courseProgress', JSON.stringify(data));
}

function getCourseProgressValue(courseKey) {
    var data = getCourseProgress();
    return data[courseKey] !== undefined ? data[courseKey] : 0;
}

function setCourseProgress(courseKey, value) {
    var data = getCourseProgress();
    data[courseKey] = value;
    saveCourseProgress(data);
}

document.addEventListener('DOMContentLoaded', function () {
    renderNavbarUser();
    renderProfileInfo();
});
