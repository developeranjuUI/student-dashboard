export const setUserRole = (role) => {
  if (role === null || role === undefined) {
    localStorage.removeItem('userRole');
  } else {
    localStorage.setItem('userRole', role);
  }
};

export const getUserRole = () => {
  return localStorage.getItem('userRole');
};