(function () {
    const t = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', t);
})();

function loadUsers() {
    const raw = localStorage.getItem('users');
    if (!raw) return [];
    try {
        return JSON.parse(raw) || [];
    } catch (e) {
        return [];
    }
}

function saveUsers(users) {
    localStorage.setItem('users', JSON.stringify(users));
}

function findUserByName(username) {
    const list = loadUsers();
    return list.find(function (u) {
        return u.username === username;
    }) || null;
}

function clearValidation(inputEl) {
    inputEl.classList.remove('is-invalid', 'is-valid');
}

function markValid(inputEl) {
    inputEl.classList.remove('is-invalid');
    inputEl.classList.add('is-valid');
}

function markInvalid(inputEl) {
    inputEl.classList.remove('is-valid');
    inputEl.classList.add('is-invalid');
}

function showAlert(message, type) {
    const existing = document.getElementById('page_alert');
    if (existing) existing.remove();

    const div = document.createElement('div');
    div.id = 'page_alert';
    div.className = 'alert alert-' + (type || 'success') + ' alert-dismissible fade show mt-3';
    div.setAttribute('role', 'alert');
    div.innerHTML = message +
        '<button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>';

    const card = document.querySelector('.card-body');
    if (card) card.appendChild(div);
}

function initLogin() {
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const loginBtn = document.getElementById('login_btn');
    const rememberBox = document.getElementById('remember_me');
    const alertUsername = document.getElementById('alert_username');
    const alertPassword = document.getElementById('alert_password');

    if (!usernameInput || !passwordInput || !loginBtn) return;

    const remembered = localStorage.getItem('remember_me');
    if (remembered) {
        usernameInput.value = remembered;
        if (rememberBox) rememberBox.checked = true;
        passwordInput.focus();
    }

    usernameInput.addEventListener('input', function () {
        clearValidation(usernameInput);
        if (alertUsername) alertUsername.style.display = 'none';
    });
    passwordInput.addEventListener('input', function () {
        clearValidation(passwordInput);
        if (alertPassword) alertPassword.style.display = 'none';
    });

    [usernameInput, passwordInput].forEach(function (el) {
        el.addEventListener('keydown', function (e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                loginBtn.click();
            }
        });
    });

    loginBtn.addEventListener('click', function () {
        const username = usernameInput.value.trim();
        const password = passwordInput.value;

        if (!username) {
            markInvalid(usernameInput);
            if (alertUsername) {
                alertUsername.textContent = '请输入用户名';
                alertUsername.style.display = 'block';
            }
            return;
        }
        if (!password) {
            markInvalid(passwordInput);
            if (alertPassword) {
                alertPassword.textContent = '请输入密码';
                alertPassword.style.display = 'block';
            }
            return;
        }

        const user = findUserByName(username);

        if (!user) {
            markInvalid(usernameInput);
            if (alertUsername) {
                alertUsername.textContent = '用户名不存在';
                alertUsername.style.display = 'block';
            }
            return;
        }

        if (user.password !== password) {
            markInvalid(passwordInput);
            if (alertPassword) {
                alertPassword.textContent = '密码错误';
                alertPassword.style.display = 'block';
            }
            return;
        }

        localStorage.setItem('isLoggedIn', 'true');
        const userInfo = { username: user.username, registerTime: user.registerTime };
        localStorage.setItem('currentUser', JSON.stringify(userInfo));

        if (rememberBox && rememberBox.checked) {
            localStorage.setItem('remember_me', username);
        } else {
            localStorage.removeItem('remember_me');
        }

        loginBtn.disabled = true;
        loginBtn.innerHTML = '<i class="bi bi-check-circle-fill"></i> 登录成功，跳转中...';

        setTimeout(function () {
            window.location.href = '../index.html';
        }, 500);
    });
}

function initRegister() {
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const confirmInput = document.getElementById('confirm_password');
    const registerBtn = document.getElementById('register_btn');

    if (!usernameInput || !passwordInput || !confirmInput || !registerBtn) return;

    usernameInput.addEventListener('input', function () {
        const val = usernameInput.value.trim();
        if (val.length === 0) {
            clearValidation(usernameInput);
            return;
        }
        if (val.length < 3 || val.length > 16) {
            markInvalid(usernameInput);
            return;
        }
        if (findUserByName(val)) {
            markInvalid(usernameInput);
            const alertEl = document.getElementById('alert_username');
            if (alertEl) alertEl.textContent = '该用户名已被注册';
            return;
        }
        markValid(usernameInput);
    });

    passwordInput.addEventListener('input', function () {
        const val = passwordInput.value;
        if (val.length === 0) {
            clearValidation(passwordInput);
            return;
        }
        if (val.length < 6) {
            markInvalid(passwordInput);
            return;
        }
        markValid(passwordInput);
        if (confirmInput.value.length > 0) {
            confirmInput.dispatchEvent(new Event('input'));
        }
    });

    confirmInput.addEventListener('input', function () {
        const val = confirmInput.value;
        if (val.length === 0) {
            clearValidation(confirmInput);
            return;
        }
        if (val !== passwordInput.value) {
            markInvalid(confirmInput);
            return;
        }
        markValid(confirmInput);
    });

    [usernameInput, passwordInput, confirmInput].forEach(function (el) {
        el.addEventListener('keydown', function (e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                registerBtn.click();
            }
        });
    });

    registerBtn.addEventListener('click', function () {
        const username = usernameInput.value.trim();
        const password = passwordInput.value;
        const confirm = confirmInput.value;

        let valid = true;

        if (username.length < 3 || username.length > 16) {
            markInvalid(usernameInput);
            valid = false;
        }
        if (findUserByName(username)) {
            markInvalid(usernameInput);
            const alertEl = document.getElementById('alert_username');
            if (alertEl) alertEl.textContent = '该用户名已被注册';
            valid = false;
        }
        if (password.length < 6) {
            markInvalid(passwordInput);
            valid = false;
        }
        if (confirm !== password) {
            markInvalid(confirmInput);
            valid = false;
        }

        if (!valid) return;

        const users = loadUsers();
        users.push({
            username: username,
            password: password,
            registerTime: new Date().toLocaleString('zh-CN')
        });
        saveUsers(users);

        registerBtn.disabled = true;
        registerBtn.innerHTML = '<i class="bi bi-check-circle-fill"></i> 注册成功，跳转中...';

        showAlert(
            '<i class="bi bi-check-circle-fill"></i> 注册成功！即将跳转到登录页...',
            'success'
        );

        setTimeout(function () {
            window.location.href = 'login.html';
        }, 1200);
    });
}
