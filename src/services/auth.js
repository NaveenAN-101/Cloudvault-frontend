const authService = {
  login(email) {
    localStorage.setItem("userId", email);
  },
  logout() {
    localStorage.clear();
  },
  getUserId() {
    return localStorage.getItem("userId");
  },
};

export default authService;
