
function verifyUser(otp) {
  const payload = {
    "token": `${otp}`
  };

  fetch('https://reqres.in/api/app-users/verify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  .then(response => response.json())
  .then(data => {
    console.log(data)
    console.log(data.data.session_token)
    if (data.data.session_token) {
      localStorage.setItem('token', JSON.stringify(btoa(data.data.session_token)));
      window.location.href = "./app.html";
    } else {
      alert('Signup failed')
    }
  });
}
export default verifyUser;