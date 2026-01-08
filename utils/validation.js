// Nepal-specific validation utilities
const nepalValidation = {

  // Validate Nepal Citizenship Number
  // Common academic format: 01-01-00123 / 12-34-56789
  validateCitizenshipNumber: function (number) {
    if (!number) return { isValid: true, message: '' }; // Optional

    const citizenshipRegex = /^\d{2}-\d{2}-\d{3,5}$/;
    const isValid = citizenshipRegex.test(number);

    return {
      isValid,
      message: isValid
        ? ''
        : 'Citizenship Number must be in format: 01-01-00123'
    };
  },

  // Validate Nepal Mobile Number
  // Accepts common Nepal mobile prefixes (96, 97, 98) with 10 digits
  validatePhone: function (phone) {
    if (!phone) return { isValid: true, message: '' }; // Optional

    const cleanPhone = phone.replace(/\s/g, '');
    // Optional country code +977 or leading 0 allowed
    const phoneRegex = /^(?:\+977|0)?(96|97|98)\d{8}$/;
    const isValid = phoneRegex.test(cleanPhone);

    return {
      isValid,
      message: isValid
        ? ''
        : 'Phone number must be a valid Nepal mobile number (96XXXXXXXX, 97XXXXXXXX or 98XXXXXXXX)'
    };
  },

  // Validate Date (not in future)
  validateDateNotFuture: function (dateString) {
    const inputDate = new Date(dateString);
    const today = new Date();
    today.setHours(23, 59, 59, 999);

    const isValid = inputDate <= today;

    return {
      isValid,
      message: isValid ? '' : 'Date cannot be in the future'
    };
  },

  // Birth Date (not older than 120 years)
  validateBirthDate: function (dateString) {
    const birthDate = new Date(dateString);
    const today = new Date();
    const minDate = new Date();
    minDate.setFullYear(today.getFullYear() - 120);

    const isValid = birthDate >= minDate && birthDate <= today;

    return {
      isValid,
      message: isValid
        ? ''
        : 'Birth date must be within the last 120 years and not in the future'
    };
  },

  // Death Date (reasonable range)
  validateDeathDate: function (dateString) {
    const deathDate = new Date(dateString);
    const today = new Date();
    const minDate = new Date();
    minDate.setFullYear(today.getFullYear() - 150);

    const isValid = deathDate >= minDate && deathDate <= today;

    return {
      isValid,
      message: isValid
        ? ''
        : 'Death date must be within a reasonable range'
    };
  },

  // Age at Death
  validateAgeAtDeath: function (age) {
    if (!age) return { isValid: true, message: '' };

    const ageNum = parseInt(age);
    const isValid = ageNum >= 0 && ageNum <= 150;

    return {
      isValid,
      message: isValid
        ? ''
        : 'Age at death must be between 0 and 150 years'
    };
  },

  // Birth Weight (kg)
  validateBirthWeight: function (weight) {
    if (!weight) return { isValid: true, message: '' };

    const weightNum = parseFloat(weight);
    const isValid = weightNum >= 0.5 && weightNum <= 6.0;

    return {
      isValid,
      message: isValid
        ? ''
        : 'Birth weight must be between 0.5kg and 6.0kg'
    };
  },

  // Name validation (works for Nepali + English names)
  validateName: function (name) {
    if (!name) return { isValid: false, message: 'Name is required' };

    const nameRegex = /^[A-Za-z\u0900-\u097F\s\-']+$/; // includes Devanagari
    const isValid = nameRegex.test(name) && name.length >= 2 && name.length <= 50;

    return {
      isValid,
      message: isValid
        ? ''
        : 'Name must be 2–50 characters and contain only letters'
    };
  },

  // Location validation (Province, District, Municipality)
  validateLocation: function (location) {
    if (!location) return { isValid: false, message: 'Location is required' };

    const isValid = location.length >= 3 && location.length <= 100;

    return {
      isValid,
      message: isValid
        ? ''
        : 'Location must be between 3 and 100 characters'
    };
  },

  // Occupation
  validateOccupation: function (occupation) {
    if (!occupation) return { isValid: true, message: '' };

    const isValid = occupation.length >= 2 && occupation.length <= 50;

    return {
      isValid,
      message: isValid
        ? ''
        : 'Occupation must be between 2 and 50 characters'
    };
  },

  // -------------------------
  // Birth Registration
  // -------------------------
  validateBirthRegistration: function (data) {
    const errors = [];

    if (!this.validateName(data.child_first_name).isValid)
      errors.push("Child First Name is invalid");

    if (!this.validateName(data.child_last_name).isValid)
      errors.push("Child Last Name is invalid");

    if (!this.validateBirthDate(data.date_of_birth).isValid)
      errors.push("Invalid Date of Birth");

    if (!this.validateLocation(data.place_of_birth).isValid)
      errors.push("Invalid Place of Birth");

    if (!['Male', 'Female'].includes(data.gender))
      errors.push("Gender must be Male or Female");

    if (!this.validateName(data.mother_first_name).isValid)
      errors.push("Mother's First Name is invalid");

    if (!this.validateName(data.father_first_name).isValid)
      errors.push("Father's First Name is invalid");

    if (data.mother_citizenship_number) {
      const c = this.validateCitizenshipNumber(data.mother_citizenship_number);
      if (!c.isValid) errors.push(c.message);
    }

    if (data.father_citizenship_number) {
      const c = this.validateCitizenshipNumber(data.father_citizenship_number);
      if (!c.isValid) errors.push(c.message);
    }

    if (data.informant_contact) {
      const p = this.validatePhone(data.informant_contact);
      if (!p.isValid) errors.push(p.message);
    }

    if (data.weight_kg) {
      const w = this.validateBirthWeight(data.weight_kg);
      if (!w.isValid) errors.push(w.message);
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  },

  // -------------------------
  // Death Registration
  // -------------------------
  validateDeathRegistration: function (data) {
    const errors = [];

    if (!this.validateName(data.deceased_first_name).isValid)
      errors.push("Deceased First Name is invalid");

    if (!this.validateName(data.deceased_last_name).isValid)
      errors.push("Deceased Last Name is invalid");

    if (!this.validateDeathDate(data.date_of_death).isValid)
      errors.push("Invalid Date of Death");

    if (!this.validateLocation(data.place_of_death).isValid)
      errors.push("Invalid Place of Death");

    if (!['Male', 'Female'].includes(data.gender))
      errors.push("Gender must be Male or Female");

    if (data.age_at_death) {
      const a = this.validateAgeAtDeath(data.age_at_death);
      if (!a.isValid) errors.push(a.message);
    }

    if (data.informant_contact) {
      const p = this.validatePhone(data.informant_contact);
      if (!p.isValid) errors.push(p.message);
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }
};

module.exports = nepalValidation;
