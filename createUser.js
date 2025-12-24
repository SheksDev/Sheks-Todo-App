

function createUser(email) {

  fetch('https://reqres.in/api/app-users/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': 'pub_6304fac20a27878f2d42ea706179742629395f7f1b049c6b696353b6a1d3a773',
      'x-reqres-env': 'prod'
    },
    body: JSON.stringify({ email }),
  })
  .then(response => response.json())
  .then(data => {
    console.log(data);
  });
};
export default createUser;
