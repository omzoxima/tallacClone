import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

@Injectable()
export class MailerService {
  transporter: any;
  constructor() {
    this.transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || '587'),
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  }

  async sendInviteMail(to: string, inviteUrl: string) {
    const info = await this.transporter.sendMail({
      from: process.env.SMTP_FROM || 'no-reply@tallac.io',
      to,
      subject: 'You are invited to Tallac — set your password',
      html: `Hello,<br/><br/>You have been invited to the Tallac portal.<br/>Click here to set your password and activate your account: <a href="${inviteUrl}">${inviteUrl}</a><br/><br/>If you didn't expect this, ignore this message.<br/><br/>Thanks,<br/>Tallac Team`,
    });
    console.log('Mail sent', info.messageId);
    return info;
  }
}
