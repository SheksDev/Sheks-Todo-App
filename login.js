import createUser from "./createUser.js";
import verifyUser from "./verifyUser.js";

const logInForm = document.querySelector('#logInForm');
const password = document.querySelector('#password');
const email = document.querySelector('#email');
const inputs = document.querySelectorAll('input');

const token = localStorage.getItem("token");
const getPassword = localStorage.getItem("password");
const getEmail = localStorage.getItem("email");

if (!token) {
  window.location.href = "./index.html";
}


// Log in existing users

function debounce(cb, delay) {
  let timer
  
  return(...args) => {
    clearTimeout(timer)
    timer = setTimeout(() => {
      cb(...args)
    }, delay)
  }
}

inputs.forEach(input => {
  input.addEventListener('focus', () => {
    input.style.border = '#F7B2AD solid 3px';
  });
});

function handleError(input, message) {
  const parent = input.parentElement;
  const errorMsg = parent.querySelector('.errorMsg');

  input.classList.add('error');
  input.classList.remove('success');

  errorMsg.textContent = message;
  errorMsg.style.display = 'block';
}

function handleSuccess(input) {
  const parent = input.parentElement;
  const errorMsg = parent.querySelector('.errorMsg');

  input.classList.add('success');
  input.classList.remove('error');

  errorMsg.style.display = 'none';
}

email.addEventListener('blur', () => {
  email.style.border = '#F7B2AD solid 2px';
});

password.addEventListener('blur', () => {
  password.style.border = '#F7B2AD solid 2px';
});

logInForm.addEventListener('submit', (e) => {

  e.preventDefault()

  const emailValue = email.value.trim();
  const passwordValue = password.value.trim();

  if(passwordValue === "") {
    handleError(password, 'Please enter password');
  } else if (passwordValue !== atob(getPassword)) {
    handleError(password, 'Please enter correct password');
  } else {
    handleSuccess(password);
  }

  if(emailValue === "") {
    handleError(email, 'Please enter email');
  } else if (emailValue !== atob(getEmail)) {
    handleError(email, 'Please enter correct email');
  } else {
    handleSuccess(email);
  }

  if (password.value === atob(getPassword) && email.value === atob(getEmail) && token) {
    window.location.href = './app.html';
  }
});


// Password Reset Function

const resetPassword = document.querySelector('.resetPassword');
const resetPasswordForm = document.querySelector('#resetPasswordForm');
const newPassword = document.querySelector('#newPassword');
const confirmNewPassword = document.querySelector('#confirmNewPassword');

resetPassword.addEventListener('click', () => {
  localStorage.removeItem('password');
  localStorage.removeItem('token');

  document.querySelector("#login").style.display = 'none';
  document.querySelector("#resetPassword").style.display = 'flex';
});

function handlePasswordStrength(input, strength) {
  const parent = input.parentElement;
  const strengthMsg = parent.querySelector('.strength');

  if (strength == 0){
    strengthMsg.textContent = "";
    strengthMsg.style.display = 'none';
  }else if (strength <= 1) {
    strengthMsg.textContent = 'Weak Password';
    strengthMsg.style.display = 'block';
    strengthMsg.style.color = 'red';
    input.classList.add('error');
  } else if (strength == 2 || strength == 3) {
    strengthMsg.textContent = 'Medium Strength';
    strengthMsg.style.display = 'block';
    strengthMsg.style.color = 'orange';
  } else if (strength > 3) {
    strengthMsg.textContent = 'Strong Password';
    strengthMsg.style.display = 'block';
    strengthMsg.style.color = 'green';
  }
};

newPassword.addEventListener('input', 
  debounce(() => {
  const passwordValue = newPassword.value.trim();
  
  let strength = 0;

  if(passwordValue === "") {
    handleError(newPassword, 'Please enter password');
    strength = 0;
  } else if (passwordValue.length < 8 ) {
    handleError(newPassword, 'Password must be at least 8 characters');
  };

  if (passwordValue.length >= 8) {
    strength++;
    handleSuccess(newPassword);
    if (/[A-Z]/.test(passwordValue)) strength++;
    if (/[0-9]/.test(passwordValue)) strength++;
    if (/[\W_]/.test(passwordValue)) strength++;
  };

  handlePasswordStrength(newPassword, strength);
  }, 1500)
);

newPassword.addEventListener('blur', () => {
  password.style.border = '#F7B2AD solid 2px';
});

confirmNewPassword.addEventListener('input', 
  debounce(() => {
  const passwordValue = confirmNewPassword.value.trim();

  if(passwordValue === "") {
    handleError(confirmNewPassword, 'Please reconfirm password');
  } else if(passwordValue !== newPassword.value.trim()) {
    handleError(confirmNewPassword, 'Password enter correct password');
  } else {
    handleSuccess(confirmNewPassword);
  }
  }, 1000)
);

confirmNewPassword.addEventListener('blur', () => {
  confirmNewPassword.style.border = '#F7B2AD solid 2px';
});

resetPasswordForm.addEventListener('submit', (e) => {
  e.preventDefault();

  localStorage.setItem('password', btoa(newPassword.value));

  updateTimer();
  createUser(atob(getEmail));

  document.querySelector('#resetPassword').style.display = 'none';
  document.querySelector("#verify").style.display = 'flex';
});


const verifyUserForm = document.querySelector('#verifyUser');
const otp = document.querySelector('#oneTimePasscode');

// User Verification

verifyUserForm.addEventListener('submit', e => {
  e.preventDefault();

  verifyUser(otp.value);
})


// Verificaton Code expiry time counter

const resendCode = document.querySelector('.resendCode');
const timer = document.querySelector('.timer');

let totalSeconds = 15 * 60; // 15 minutes
let timerId = null;
let isRunning = false;

function timeFormat(seconds) {
  let mins = Math.floor(seconds / 60);
  let  secs = seconds % 60;

  return (
    String(mins).padStart(2, "0") + ":" +
    String(secs).padStart(2, "0")
  );
}

function updateTimer() {
  isRunning = true;
  timerId = setTimeout(updateTimer, 1000);

  if(totalSeconds <= 0) {
    clearTimeout(timerId);
    isRunning = false;
    timer.textContent = "(00:00)"
    return;
  }

  timer.textContent = `(${timeFormat(totalSeconds)})`;
  totalSeconds--;
}

resendCode.addEventListener('click', () => {

  const getEmail = localStorage.getItem("email");
  const getPassword = localStorage.getItem("password");

  if (!isRunning) {
    // localStorage.setItem('password', getPassword);
    totalSeconds = 15 * 60;
    updateTimer();
    createUser(getEmail, getPassword);
  }
})