// ЭЛЕМЕНТЫ 
const welcomeTitle = document.getElementById('welcome-title');
const form = document.getElementById('registration-form');
const password = document.getElementById('password');
const password2 = document.getElementById('password2');
const passwordError = document.getElementById('password-match-error');

//  ПРОВЕРКА ПРИ ЗАГРУЗКЕ 
const savedUser = JSON.parse(localStorage.getItem('currentUser'));

if (savedUser) {
  showProfile(savedUser);
}

//  ОТПРАВКА ФОРМЫ 
form.addEventListener('submit', function (e) {
  e.preventDefault();

  const formData = new FormData(form);
  const user = Object.fromEntries(formData.entries());

  // ВАЛИДАЦИЯ ПАРОЛЯ 
  const passwordRegex =
    /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  if (!passwordRegex.test(user.password)) {
    alert(
      'Пароль должен содержать минимум 8 символов, одну заглавную букву, цифру и символ'
    );
    return;
  }

  if (user.password !== user.password2) {
    passwordError.style.display = 'block';
    return;
  } else {
    passwordError.style.display = 'none';
  }

  //  СОХРАНЕНИЕ 
  const firstName = user.username.split(' ')[0];

  localStorage.setItem('currentUserName', firstName);
  localStorage.setItem('currentUser', JSON.stringify({
    name: user.username,
    email: user.email,
    password: user.password
  }));

  showProfile({
    name: user.username,
    email: user.email
  });
});

// ФУНКЦИЯ ОТОБРАЖЕНИЯ ПРОФИЛЯ 
function showProfile(user) {
  const firstName = user.name.split(' ')[0];

  welcomeTitle.textContent = `Привет, ${firstName}!`;

  form.style.display = 'none';

  const profileBlock = document.createElement('div');
  profileBlock.className = 'demo-section';
  profileBlock.innerHTML = `
    <h3>Настройки профиля</h3>
    <p><strong>Имя:</strong> ${user.name}</p>
    <p><strong>Email:</strong> ${user.email}</p>
    <button id="logout">Выйти</button>
  `;

  document.body.append(profileBlock);

  document.getElementById('logout').addEventListener('click', () => {
    localStorage.clear();
    location.reload();
  });
}
