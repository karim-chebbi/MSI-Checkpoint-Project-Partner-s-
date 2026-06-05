import {capitalizeFirstLetter} from '../../utils'

const welcome = {
  subject: "Welcome to Our E-Commerce Store!",
  body: (params: Record<string, any>) => `
      Dear ${capitalizeFirstLetter(params.name)},

      Welcome to our e-commerce store! We're excited to have you join us.

      Your account has been successfully created. You can now start shopping and enjoy our wide range of products.

      If you have any questions, feel free to contact our support team.

      Happy shopping!

      Best regards,
      The E-Commerce Team
    `
};

const orderConfirmation = {
  subject: "Order Confirmation - Order #${orderId}",
  body: (params: Record<string, any>) => `
      Dear ${capitalizeFirstLetter(params.name)},

      Thank you for your order! We're pleased to confirm that we've received your order #${params.orderId}.

      Order Details:
      ${params.orderDetails}

      Total Amount: ${params.totalAmount}

      We'll send you another email when your order has been shipped.

      If you have any questions about your order, please don't hesitate to contact us.

      Thank you for shopping with us!

      Best regards,
      The E-Commerce Team
    `
};

const passwordReset = {
  subject: "Password Reset Request",
  body: (params: Record<string, any>) => `
      Dear ${capitalizeFirstLetter(params.name)},

      We received a request to reset your password. If you did not make this request, please ignore this email.

      To reset your password, please click the link below:
      ${params.resetLink}

      If you have any questions or need assistance, feel free to contact our support team.

      Best regards,
      The E-Commerce Team
    `
};

export default {welcome, orderConfirmation, passwordReset};

export type EmailTemplateName = 'welcome' | 'orderConfirmation' | 'passwordReset';