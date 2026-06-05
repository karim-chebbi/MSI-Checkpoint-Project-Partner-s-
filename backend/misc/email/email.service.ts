import nodemailer from 'nodemailer';
import {createChildLogger} from "../../logger";
import emailTemplates, {EmailTemplateName} from "./templates";

const SMTP_HOST = process.env.SMTP_HOST || 'localhost';
const SMTP_PORT = parseInt(process.env.SMTP_PORT || '587', 10);
const SMTP_USERNAME = process.env.SMTP_USERNAME || '';
const SMTP_PASSWORD = process.env.SMTP_PASSWORD || '';
const DEFAULT_FROM_EMAIL = process.env.DEFAULT_FROM_EMAIL || '"Admin" <team@example.com>'

class EmailService {
  private static instance: EmailService;
  private logger = createChildLogger(EmailService.name);
  private templates = emailTemplates;
  private transporter: nodemailer.Transporter | null;

  private constructor() {
    this.logger.info('EmailService initializing');
    this.transporter = null;
    if (SMTP_HOST && SMTP_PORT && SMTP_USERNAME && SMTP_PASSWORD) {
      this.transporter = nodemailer.createTransport({
        host: SMTP_HOST,
        port: SMTP_PORT,
        auth: {
          user: SMTP_USERNAME,
          pass: SMTP_PASSWORD,
        },
      });
    }

    this.logger.info('EmailService initialized');
    this.sendEmail = this.sendEmail.bind(this);
  }

  public static getInstance(): EmailService {
    if (!EmailService.instance) {
      EmailService.instance = new EmailService();
    }
    return EmailService.instance;
  }

  public async sendEmail(receiverEmail: string, templateName: EmailTemplateName, params: Record<string, string>): Promise<void> {
    const template = this.templates[templateName];
    if (!template) {
      throw new Error(`Email template '${templateName}' not found`);
    }

    const subject = template.subject.replace(/\${(\w+)}/g, (_, key) => params[key] || '');
    const htmlBody = template.body(params);

    // Logic to send an email (you'd replace this with actual email sending logic)
    this.logger.info(`Sending email to ${receiverEmail} with subject "${subject}"`);

    if (!this.transporter) {
      this.logger.info(`Email body: ${htmlBody}`);
      this.logger.error('Email transporter is not configured. Cannot send email.');
      return;
    }

    await this.transporter.sendMail({
      from: DEFAULT_FROM_EMAIL, // sender address
      to: receiverEmail, // list of receivers
      subject, // Subject line
      html: htmlBody, // html body
    });
  }
}

export default EmailService.getInstance();