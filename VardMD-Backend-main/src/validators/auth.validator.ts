import { body, param, query } from 'express-validator';


export const signupValidator = [
  body('firstName')
    .trim()
    .notEmpty()
    .withMessage('First name is required')
    .isLength({ min: 2, max: 50 })
    .withMessage('First name must be between 2 and 50 characters'),

  body('lastName')
    .trim()
    .notEmpty()
    .withMessage('Last name is required')
    .isLength({ min: 2, max: 50 })
    .withMessage('Last name must be between 2 and 50 characters'),

  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Please provide a valid email')
    .normalizeEmail(),

  body('password')
    .notEmpty()
    .withMessage('Password is required')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/)
    .withMessage('Password must contain uppercase, lowercase, number and special character'),

  body('confirmPassword')
    .notEmpty()
    .withMessage('Confirm password is required')
    .custom((value, { req }) => {
      if (value !== req.body.password) {
        throw new Error('Passwords do not match');
      }
      return true;
    }),

  body('role')
    .optional()
    .isIn([
      'PATIENT', 'PROVIDER', 'PROVIDER_ADMIN',
      'LAB_IMAGING', 'LAB_ADMIN', 'PHARMACY',
      'PHARMACY_ADMIN', 'ADMIN', 'EMR',
      'EMR_ADMIN', 'SUPER_ADMIN', 'MEMBER', 'STAFF', 'TENANT_ADMIN'
    ])
    .withMessage('Invalid role'),

  body('phone')
    .optional()
    .matches(/^(\+?[1-9]\d{6,14}|0\d{6,14})$/)
    .withMessage('Please provide a valid phone number')
];

export const signinValidator = [
  body('emailOrPhone')
    .trim()
    .notEmpty()
    .withMessage('Email or phone number is required'),

  body('password')
    .notEmpty()
    .withMessage('Password is required')
];

export const verifyEmailValidator = [
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Invalid email address'),

  body('otp')
    .trim()
    .notEmpty()
    .withMessage('OTP is required')
    .isLength({ min: 6, max: 6 })
    .withMessage('OTP must be 6 digits')
];



export const resendEmailVerificationValidator = [
  body('email')
    .exists({ checkFalsy: true })
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Please provide a valid email address')
    .normalizeEmail(),
];


// 1️⃣ Forgot Password Validator
export const forgotPasswordValidator = [
  body('email')
    .exists({ checkFalsy: true })
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Please provide a valid email address')
    .normalizeEmail()
];

// 2️⃣ Reset Password Validator
export const resetPasswordValidator = [
  query('token')
    .exists({ checkFalsy: true })
    .withMessage('Token is required'),
  body('password')
    .exists({ checkFalsy: true })
    .withMessage('Password is required')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters long'),
  body('confirmPassword')
    .exists({ checkFalsy: true })
    .withMessage('Confirm Password is required')
    .custom((value, { req }) => value === req.body.password)
    .withMessage('Password and Confirm Password do not match')
];




// 4️⃣ Check MFA Status Validator
export const checkMFAStatusValidator = [
  param('userId')
    .exists({ checkFalsy: true })
    .withMessage('User ID is required')
];

// 5️⃣ Verify MFA Email Validator
export const verifyMFAEmailValidator = [
  body('token')
    .exists({ checkFalsy: true })
    .withMessage('MFA token is required')
];

// 6️⃣ Setup Authenticator Validator
export const setupAuthenticatorValidator = [
  body('userId')
    .exists({ checkFalsy: true })
    .withMessage('User ID is required')
];
