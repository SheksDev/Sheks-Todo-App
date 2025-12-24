
const token = localStorage.getItem("token");

import createUser from "./createUser.js";
import verifyUser from "./verifyUser.js";

const email = document.querySelector('#email');
const password = document.querySelector('#password');
const confirmPassword = document.querySelector('#confirmPassword');
const signInForm = document.querySelector('#signInForm');
const inputs = document.querySelectorAll('input');
const verifyUserForm = document.querySelector('#verifyUser');
const otp = document.querySelector('#oneTimePasscode');

// Creating new users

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

email.addEventListener('input', 
  debounce(() => {
  const emailValue = email.value.trim();

  if(emailValue === "") {
    handleError(email, 'Please provide your email address');
  } else if(!emailValue.includes('@') || !emailValue.includes('.')) {
    handleError(email, 'Please provide a valid email address');
  } else {
    handleSuccess(email);
  }
}, 1000)
);

email.addEventListener('blur', () => {
  email.style.border = '#F7B2AD solid 2px';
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
}

password.addEventListener('input', 
  debounce(() => {
  const passwordValue = password.value.trim();
  
  let strength = 0;

  if(passwordValue === "") {
    handleError(password, 'Please enter password');
    strength = 0;
  } else if (passwordValue.length < 8 ) {
    handleError(password, 'Password must be at least 8 characters');
  };

  if (passwordValue.length >= 8) {
    strength++;
    handleSuccess(password);
    if (/[A-Z]/.test(passwordValue)) strength++;
    if (/[0-9]/.test(passwordValue)) strength++;
    if (/[\W_]/.test(passwordValue)) strength++;
  };

  handlePasswordStrength(password, strength);
}, 1000)
);

password.addEventListener('blur', () => {
  password.style.border = '#F7B2AD solid 2px';
});

confirmPassword.addEventListener('input', 
  debounce(() => {
  const passwordValue = confirmPassword.value.trim();

  if(passwordValue === "") {
    handleError(confirmPassword, 'Please reconfirm password');
  } else if(passwordValue !== password.value.trim()) {
    handleError(confirmPassword, 'Password enter correct password');
  } else {
    handleSuccess(confirmPassword);
  }
}, 1000)
);

confirmPassword.addEventListener('blur', () => {
  confirmPassword.style.border = '#F7B2AD solid 2px';
});

signInForm.addEventListener('submit', (e) => {
  e.preventDefault();

  localStorage.setItem('password', btoa(password.value));
  localStorage.setItem('email', btoa(email.value))

  if(!token) {
    updateTimer();
    createUser(email.value);
  } else {
    document.querySelector(".alert").style.display = 'block';
  }

  const signup = document.querySelector('#signup');
  const verify = document.querySelector('#verify');

  signup.style.display = 'none';
  verify.style.display = 'flex';
});

document.querySelector('.loginRedirection button').addEventListener('click', () => {
  if(token) {
    window.location.href = './login.html';
  }
})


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