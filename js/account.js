const userSection = document.getElementById("user-section");
html = "";

let currentUser = JSON.parse(localStorage.getItem("currentUser"));
if (currentUser){
html=`
    <div class="d-flex align-items-center gap-3">
      <a href="profile.html" class="text-decoration-none text-primary fw-bold">
        <i class="fa-solid fa-user me-1"></i> ${currentUser.username }
    <a href = "" id='logout'>
        <span>Đăng Xuất</span>
    </a>
    </div>
`
} else{
        html= `
    <a href = "login.html" id='user'>
        <i class="fa-solid fa-user"></i>
        Đăng Nhập
    </a>
    `
}
userSection.innerHTML = html;

if (currentUser){
    const logoutBtn = document.getElementById('logout');
    logoutBtn.addEventListener('click', function(){
        localStorage.removeItem('currentUser');
        alert("Đã Đăng Xuất");
        window.location.href = 'login.html';
    })
} else{
    const loginBtn = document.getElementById('users');
}