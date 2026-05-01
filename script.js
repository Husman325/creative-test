document.addEventListener("DOMContentLoaded", function(){

  // ===== MENU TOGGLE =====
  const toggle = document.getElementById("menu-toggle");
  const menu = document.getElementById("menu");

  if(toggle && menu){
    toggle.addEventListener("click", function(){
      menu.classList.toggle("active");
    });
  }

  // ===== MODAL (LOGIN / SIGNUP) =====
  const modal = document.getElementById("modal");
  const loginBtn = document.getElementById("loginBtn");
  const signupBtn = document.getElementById("signupBtn");
  const closeModal = document.getElementById("closeModal");

  const loginForm = document.getElementById("loginForm");
  const signupForm = document.getElementById("signupForm");

  // LOGIN CLICK
  if(loginBtn){
    loginBtn.onclick = () => {
      modal.style.display = "flex";
      loginForm.style.display = "block";
      signupForm.style.display = "none";
    };
  }

  // SIGNUP CLICK
  if(signupBtn){
    signupBtn.onclick = () => {
      modal.style.display = "flex";
      loginForm.style.display = "none";
      signupForm.style.display = "block";
    };
  }

  // CLOSE BUTTON
  if(closeModal){
    closeModal.onclick = () => {
      modal.style.display = "none";
    };
  }

  // CLICK OUTSIDE
  window.onclick = (e) => {
    if(e.target === modal){
      modal.style.display = "none";
    }
  };

});