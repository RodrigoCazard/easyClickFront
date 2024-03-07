export const isEmailValid = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const isAllFieldsComplete = (data) => {
  if (typeof data !== "object" || Object.keys(data).length === 0) {
    return false;
  }

  for (const key in data) {
    if (!data[key] || data[key].trim() === "") {
      return false;
    }
  }

  return true;
};

const isNameValid = (name) => {
  if (typeof name !== "string" || name.length < 4) {
    return false;
  }

  return true;
};

const isFristLastNameValid = (name) => {
  if (typeof name !== "string" || name.length < 2) {
    return false;
  }

  return true;
};

const isPasswordValid = (name) => {
  if (typeof name !== "string" || name.length < 6) {
    return false;
  }

  return true;
};

const isPhoneValid = (phone) => {
  if (typeof phone !== "string" || phone.length < 8) {
    return false;
  }

  if (!/^\d+$/.test(phone)) {
    return false;
  }

  return true;
};

const arePasswordsMatching = (password1, password2) => {
  if (
    typeof password1 !== "string" ||
    typeof password2 !== "string" ||
    password1 === "" ||
    password2 === ""
  ) {
    return false;
  }

  console.log(password1, password2);
  if (password1 !== password2) {
    return false;
  }

  return true;
};

export const validateUserRegistration = (formData, confirm_password) => {
  if (!isAllFieldsComplete(formData)) {
    return "Debe completar todos los campos";
  }

  if (!isFristLastNameValid(formData.first_name)) {
    return "El primer nombre debe tener más de 2 caracteres";
  }
  if (!isFristLastNameValid(formData.last_name)) {
    return "El apellido debe tener más de 2 caracteres";
  }

  if (!isEmailValid(formData.email)) {
    return "El correo electrónico no es válido";
  }

  if (!isPasswordValid(formData.password)) {
    return "La contraseña debe tener más de 8 caracteres";
  }
  if (!arePasswordsMatching(formData.password, confirm_password)) {
    return "Las contraseñas no coinciden";
  }
  return null;
};
export const validateUserLogin = (formData) => {
  if (!isAllFieldsComplete(formData)) {
    return "Debe completar todos los campos";
  }

  if (!isEmailValid(formData.email)) {
    return "El correo electrónico no es válido";
  }

  if (!isPasswordValid(formData.password)) {
    return "La contraseña debe tener más de 8 caracteres";
  }

  return null;
};
export const validateContactForm = (formData) => {
  if (!isAllFieldsComplete(formData)) {
    return "Debe completar todos los campos";
  }

  if (!isNameValid(formData.name)) {
    return "El nombre debe tener más de 4 caracteres";
  }

  if (!isEmailValid(formData.email)) {
    return "El correo electrónico no es válido";
  }

  return null; // Si todas las validaciones pasan, devuelve null (sin errores)
};
