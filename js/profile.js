const profileInfo = document.getElementById("profile-info");
const dataUser = JSON.parse(localStorage.getItem("currentUser"));
html=""
if (dataUser){
html=`
  <div class="card mx-auto shadow" style="max-width: 400px;">
    <div class="card-body text-center">
      <img src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
           alt="User avatar"
           class="rounded-circle mb-3"
           width="100" height="100">

      <h4>${dataUser.username}</h4>
      <p class="text-muted">${dataUser.email || "Chưa có email"}</p>

      <div class="d-grid gap-2 mt-3">
      <input type="file" id="avatarInput" accept="image/*" class="form-control mb-2 d-none">
        <button id="changeUsernameBtn" class="btn btn-primary">Đổi Username</button>
        <button id="changePasswordBtn" class="btn btn-warning">Đổi Mật Khẩu</button>
        <button id="logoutBtn" class="btn btn-danger">Đăng xuất</button>
        <button id="deleteAccountBtn" class="btn btn-danger ">Xóa Tài Khoản</button>
      </div>

      <div id="usernameForm" class="mt-4 d-none text-start">
        <label class="form-label">Nhập username mới:</label>
        <input type="text" id="newUsername" class="form-control mb-2" placeholder="Username mới">
        <button id="saveUsernameBtn" class="btn btn-success w-100">Lưu</button>
      </div>


      <div id="passwordForm" class="mt-4 d-none text-start">
        <label class="form-label">Mật khẩu cũ:</label>
        <input type="password" id="oldPassword" class="form-control mb-2" placeholder="Nhập mật khẩu cũ">
        <label class="form-label">Mật khẩu mới:</label>
        <input type="password" id="newPassword" class="form-control mb-2" placeholder="Nhập mật khẩu mới">
        <input type="password" id="confirmNewPassword" class="form-control mb-2" placeholder="Xác nhận mật khẩu mới">
        <button id="savePasswordBtn" class="btn btn-success w-100">Lưu</button>
      </div>
    </div>
  </div>
`}

profileInfo.innerHTML=html
if (dataUser) {
  const logoutBtn = document.getElementById("logoutBtn");
  const changeUsernameBtn = document.getElementById("changeUsernameBtn");
  const changePasswordBtn = document.getElementById("changePasswordBtn");
  const usernameForm = document.getElementById("usernameForm");
  const passwordForm = document.getElementById("passwordForm");

  
changeUsernameBtn.addEventListener("click", () => {
    usernameForm.classList.toggle("d-none");
    passwordForm.classList.add("d-none");
  });
  changePasswordBtn.addEventListener("click", () => {
    passwordForm.classList.toggle("d-none");
    usernameForm.classList.add("d-none");
  });

  // Đăng xuất
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("currentUser");
    alert("Đã đăng xuất!");
    window.location.href = "login.html";
  });

    document.getElementById("saveUsernameBtn").addEventListener("click", () => {
    const newUsername = document.getElementById("newUsername").value.trim();
    if (!newUsername) return alert("Vui lòng nhập username mới!");

    dataUser.username = newUsername;
    localStorage.setItem("currentUser", JSON.stringify(dataUser));

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const updatedUsers = users.map(u =>
      u.email === dataUser.email ? dataUser : u
    );
    localStorage.setItem("users", JSON.stringify(updatedUsers));

    alert("Đã đổi username thành công!");
    window.location.reload();
  });

document.getElementById("savePasswordBtn").addEventListener("click", () => {
  const oldPassword = document.getElementById("oldPassword").value.trim();
  const newPassword = document.getElementById("newPassword").value.trim();
  const confirmNewPassword = document.getElementById("confirmNewPassword").value.trim();

    let lowerCaseLetter = /[a-z]/;
    let upperCaseLetter = /[A-Z]/;
    let numbers = /[0-9]/;

  if (!oldPassword || !newPassword || !confirmNewPassword)
    return alert("Vui lòng nhập đầy đủ mật khẩu!");

  if (oldPassword !== dataUser.pw)
    return alert("Mật khẩu cũ không đúng!");

  if (newPassword.length < 8) 
    return alert("Mật khẩu phải có ít nhất 8 ký tự!");

  if (!lowerCaseLetter.test(newPassword)) 
    return alert("Mật khẩu phải chứa ít nhất 1 chữ thường!");

  if (!upperCaseLetter.test(newPassword)) 
    return alert("Mật khẩu phải chứa ít nhất 1 chữ in hoa!");

  if (!numbers.test(newPassword)) 
    return alert("Mật khẩu phải chứa ít nhất 1 số!");

  if (newPassword !== confirmNewPassword)
    return alert("Xác nhận mật khẩu không khớp!");

  dataUser.pw = newPassword;
  localStorage.setItem("currentUser", JSON.stringify(dataUser));

  const users = JSON.parse(localStorage.getItem("users")) || [];
  const updatedUsers = users.map(u =>
    u.email === dataUser.email ? dataUser : u
  );
  localStorage.setItem("users", JSON.stringify(updatedUsers));

  alert("Đổi mật khẩu thành công!");
  window.location.reload();
});



document.getElementById("deleteAccountBtn").addEventListener("click", () => {
  const confirmDelete = confirm("Bạn có chắc chắn muốn xóa tài khoản này? Hành động này không thể hoàn tác!");
  if (!confirmDelete) return;
  const users = JSON.parse(localStorage.getItem("users"));
  const updatedUsers = users.filter(u => u.email !== dataUser.email);
  localStorage.setItem("users", JSON.stringify(updatedUsers));
  localStorage.removeItem("currentUser");

  
  alert("Tài khoản đã được xóa thành công!");
  window.location.href = "login.html";
});

}



