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
  if (typeof name !== "string" || name.length < 5 || name.length > 50) {
    return false;
  }

  if (!/^[a-zA-ZáéíóúÁÉÍÓÚüÜñÑ\s]*$/.test(name)) {
    return false;
  }

  return true;
};

const isFristLastNameValid = (name) => {
  if (typeof name !== "string" || name.length < 3 || name.length > 50) {
    return false;
  }

  if (!/^[a-zA-ZáéíóúÁÉÍÓÚüÜñÑ\s]*$/.test(name)) {
    return false;
  }

  return true;
};

const isPasswordValid = (name) => {
  if (typeof name !== "string" || name.length < 8 || name.length > 50) {
    return false;
  }

  return true;
};

const isPhoneValid = (phone) => {
  if (typeof phone !== "string" || phone.length > 7 || phone.length < 10) {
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
    return "El  nombre debe tener más de 2 caracteres";
  }
  if (!isFristLastNameValid(formData.last_name)) {
    return "El apellido debe tener más de 2 caracteres";
  }

  if (!isEmailValid(formData.email)) {
    return "El correo electrónico no es válido";
  }

  if (!isPasswordValid(formData.password)) {
    return "La contraseña debe tener 8 o más caracteres";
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
    return "La contraseña debe tener 8 o más caracteres";
  }

  return null;
};
export const validateContactForm = (formData) => {
  if (!isAllFieldsComplete(formData)) {
    return "Debe completar todos los campos";
  }

  if (!isNameValid(formData.name)) {
    return "El nombre completo debe tener más de 4 caracteres";
  }

  if (!isEmailValid(formData.email)) {
    return "El correo electrónico no es válido";
  }

  return null; // Si todas las validaciones pasan, devuelve null (sin errores)
};
export const validateUserUpdate = (formData) => {
  if (!isAllFieldsComplete(formData)) {
    return "Debe completar todos los campos";
  }

  if (!isFristLastNameValid(formData.first_name)) {
    return "El nombre debe tener más de 2 caracteres";
  }
  if (!isFristLastNameValid(formData.last_name)) {
    return "El apellido debe tener más de 2 caracteres";
  }

  if (!isNameValid(formData.display_name)) {
    return "El nombre a mostrar debe tener más de 4 caracteres";
  }

  return null; // Si todas las validaciones pasan, devuelve null (sin errores)
};

export const validateAddress = (formData) => {
  if (!isAllFieldsComplete(formData)) {
    return "Debe completar todos los campos";
  }

  if (!isPhoneValid(formData.phone)) {
    return "El telefono no es valido";
  }
  if (!isNameValid(formData.name)) {
    return "El nombre debe tener más de 4 caracteres";
  }

  if (!isNameValid(formData.state)) {
    return "El departamento debe tener más de 4 caracteres";
  }

  if (!isNameValid(formData.location)) {
    return "La localidad debe tener más de 4 caracteres";
  }
  if (!isNameValid(formData.address)) {
    return "La direccion debe tener más de 4 caracteres";
  }

  return null; // Si todas las validaciones pasan, devuelve null (sin errores)
};
export const validateEmail = (formData) => {
  if (!formData) {
    return "Debe ingresar el correo electrónico";
  }

  if (!isEmailValid(formData)) {
    return "El correo electrónico no es válido";
  }

  return null; // Si todas las validaciones pasan, devuelve null (sin errores)
};

export const validatePasswordAndConfirmPassword = (formData) => {
  if (!isAllFieldsComplete(formData)) {
    return "Debe completar todo los campos";
  }

  if (!isPasswordValid(formData.newPassword)) {
    return "La nueva contraseña debe tener 8 o más caracteres";
  }
  if (!isPasswordValid(formData.confirmNewPassword)) {
    return "La confirmacion de la contraseña debe tener 8 o más caracteres";
  }
  if (
    !arePasswordsMatching(formData.newPassword, formData.confirmNewPassword)
  ) {
    return "Las contraseñas no coinciden";
  }

  return null;
};
