//  function signupUser() {
//       let name = document.getElementById("name").value;
//       let email = document.getElementById("email").value;
//       let password = document.getElementById("password").value;

//       if (name === "" || email === "" || password === "") {
//         alert("Please fill all fields!");
//         return false;
//       }

//     // value saved in local storage
//       localStorage.setItem("username", name);
//       localStorage.setItem("useremail", email);
//       localStorage.setItem("userpassword", password);

//       alert("Signup Successful & Data Stored in local storage!");

//     //after values stored then form values are empty
//       document.getElementById("name").value = "";
//       document.getElementById("email").value = "";
//       document.getElementById("password").value = "";

//       return false; // stop page refresh
//  }

function signupUser() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  if (name === "" || email === "" || password === "") {
    alert("Please fill all fields!");
    return false;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];

  users.push({
    name: name,
    email: email,
    password: password
  });

  localStorage.setItem("users", JSON.stringify(users));

  alert("Signup Successful!");

  document.getElementById("name").value = "";
  document.getElementById("email").value = "";
  document.getElementById("password").value = "";

    window.location.href = "./admin.html";

  return false;
}
