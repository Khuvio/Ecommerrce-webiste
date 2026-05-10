const nodemailer = require('nodemailer');

// ─── Email Transporter ─────────────────────────────────────────────────────────
const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: parseInt(process.env.EMAIL_PORT) || 587,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
};

// ─── Email Templates ───────────────────────────────────────────────────────────
const emailTemplates = {
  orderConfirmation: (order, user) => ({
    subject: `✅ Order Confirmed - ${order.orderNumber}`,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: 'Helvetica Neue', Arial, sans-serif; background: #f4f4f4; margin: 0; padding: 0; }
          .container { max-width: 600px; margin: 40px auto; background: #fff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.1); }
          .header { background: linear-gradient(135deg, #1a1a2e, #16213e); padding: 40px; text-align: center; }
          .header h1 { color: #e8b86d; margin: 0; font-size: 28px; letter-spacing: 2px; }
          .header p { color: #aaa; margin: 8px 0 0; }
          .body { padding: 40px; }
          .greeting { font-size: 18px; color: #333; margin-bottom: 20px; }
          .order-info { background: #f8f8f8; border-radius: 8px; padding: 20px; margin: 20px 0; }
          .order-info h3 { margin: 0 0 15px; color: #1a1a2e; }
          .item { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #eee; }
          .item:last-child { border-bottom: none; }
          .total { font-size: 18px; font-weight: bold; color: #1a1a2e; padding-top: 15px; text-align: right; }
          .status-badge { display: inline-block; background: #e8b86d; color: #1a1a2e; padding: 6px 16px; border-radius: 20px; font-weight: bold; font-size: 13px; }
          .footer { background: #1a1a2e; color: #888; padding: 20px; text-align: center; font-size: 12px; }
          .btn { display: inline-block; background: #e8b86d; color: #1a1a2e; padding: 12px 30px; border-radius: 6px; text-decoration: none; font-weight: bold; margin: 20px 0; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🛍️ ShopLux</h1>
            <p>Your premium shopping destination</p>
          </div>
          <div class="body">
            <p class="greeting">Hello ${user.name}! 👋</p>
            <p>Your order has been confirmed and is being processed.</p>
            
            <div class="order-info">
              <h3>📦 Order Details</h3>
              <p><strong>Order Number:</strong> ${order.orderNumber}</p>
              <p><strong>Status:</strong> <span class="status-badge">${order.status.toUpperCase()}</span></p>
              <p><strong>Date:</strong> ${new Date(order.createdAt).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
            </div>

            <div class="order-info">
              <h3>🛒 Items Ordered</h3>
              ${order.items.map(item => `
                <div class="item">
                  <span>${item.name} × ${item.quantity}</span>
                  <span>$${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              `).join('')}
              <div class="total">
                <div>Subtotal: $${order.itemsPrice?.toFixed(2)}</div>
                <div>Shipping: $${order.shippingPrice?.toFixed(2)}</div>
                <div>Tax: $${order.taxPrice?.toFixed(2)}</div>
                <div style="color:#e8b86d; font-size:20px; margin-top:8px;">Total: $${order.totalPrice?.toFixed(2)}</div>
              </div>
            </div>

            <div class="order-info">
              <h3>📍 Shipping Address</h3>
              <p>${order.shippingAddress.street}<br>
              ${order.shippingAddress.city}, ${order.shippingAddress.state} ${order.shippingAddress.zip}<br>
              ${order.shippingAddress.country}</p>
            </div>

            <center><a href="${process.env.FRONTEND_URL}/orders/${order._id}" class="btn">Track Your Order →</a></center>
          </div>
          <div class="footer">
            <p>© ${new Date().getFullYear()} ShopLux. All rights reserved.</p>
            <p>Questions? Reply to this email or contact support@shoplux.com</p>
          </div>
        </div>
      </body>
      </html>
    `,
  }),

  welcomeEmail: (user) => ({
    subject: '🎉 Welcome to ShopLux!',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: 'Helvetica Neue', Arial, sans-serif; background: #f4f4f4; margin: 0; }
          .container { max-width: 600px; margin: 40px auto; background: #fff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.1); }
          .header { background: linear-gradient(135deg, #1a1a2e, #16213e); padding: 50px 40px; text-align: center; }
          .header h1 { color: #e8b86d; margin: 0; font-size: 32px; }
          .body { padding: 40px; }
          .btn { display: inline-block; background: #e8b86d; color: #1a1a2e; padding: 14px 35px; border-radius: 6px; text-decoration: none; font-weight: bold; font-size: 16px; margin: 20px 0; }
          .footer { background: #1a1a2e; color: #888; padding: 20px; text-align: center; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🛍️ Welcome to ShopLux!</h1>
          </div>
          <div class="body">
            <h2>Hi ${user.name}! 🎊</h2>
            <p>Thank you for joining ShopLux — your premium shopping destination.</p>
            <p>Discover thousands of products from top brands, exclusive deals, and a seamless shopping experience.</p>
            <center><a href="${process.env.FRONTEND_URL}/products" class="btn">Start Shopping →</a></center>
          </div>
          <div class="footer"><p>© ${new Date().getFullYear()} ShopLux</p></div>
        </div>
      </body>
      </html>
    `,
  }),

  statusUpdate: (order, user) => ({
    subject: `📬 Order ${order.orderNumber} — Status Updated to ${order.status.toUpperCase()}`,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;padding:20px">
        <h2 style="color:#1a1a2e">Order Status Update</h2>
        <p>Hi ${user.name},</p>
        <p>Your order <strong>${order.orderNumber}</strong> status has been updated to:</p>
        <div style="background:#e8b86d;display:inline-block;padding:10px 25px;border-radius:20px;font-weight:bold;color:#1a1a2e;font-size:18px;margin:15px 0">
          ${order.status.toUpperCase()}
        </div>
        ${order.trackingNumber ? `<p>📦 Tracking Number: <strong>${order.trackingNumber}</strong></p>` : ''}
        <p><a href="${process.env.FRONTEND_URL}/orders/${order._id}" style="color:#1a1a2e">View Order Details →</a></p>
      </div>
    `,
  }),
};

// ─── Send Email ────────────────────────────────────────────────────────────────
const sendEmail = async ({ to, subject, html }) => {
  try {
    const transporter = createTransporter();
    const info = await transporter.sendMail({
      from: process.env.EMAIL_FROM || 'ShopLux <noreply@shoplux.com>',
      to,
      subject,
      html,
    });
    console.log(`📧 Email sent: ${info.messageId}`);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('❌ Email error:', error.message);
    return { success: false, error: error.message };
  }
};

// ─── Send SMS via Twilio ───────────────────────────────────────────────────────
const sendSMS = async (to, message) => {
  try {
    if (!process.env.TWILIO_ACCOUNT_SID || !process.env.TWILIO_AUTH_TOKEN) {
      console.log('⚠️  Twilio not configured, skipping SMS');
      return { success: false, error: 'Twilio not configured' };
    }
    const twilio = require('twilio')(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
    const msg = await twilio.messages.create({
      body: message,
      from: process.env.TWILIO_PHONE_NUMBER,
      to,
    });
    console.log(`📱 SMS sent: ${msg.sid}`);
    return { success: true, sid: msg.sid };
  } catch (error) {
    console.error('❌ SMS error:', error.message);
    return { success: false, error: error.message };
  }
};

// ─── Notification Helpers ──────────────────────────────────────────────────────
const notifyOrderConfirmation = async (order, user) => {
  const emailTemplate = emailTemplates.orderConfirmation(order, user);
  await sendEmail({ to: user.email, ...emailTemplate });

  if (user.phone) {
    await sendSMS(
      user.phone,
      `✅ ShopLux: Your order ${order.orderNumber} has been confirmed! Total: $${order.totalPrice?.toFixed(2)}. Track it at ${process.env.FRONTEND_URL}/orders/${order._id}`
    );
  }
};

const notifyWelcome = async (user) => {
  const emailTemplate = emailTemplates.welcomeEmail(user);
  await sendEmail({ to: user.email, ...emailTemplate });
};

const notifyStatusUpdate = async (order, user) => {
  const emailTemplate = emailTemplates.statusUpdate(order, user);
  await sendEmail({ to: user.email, ...emailTemplate });

  if (user.phone) {
    await sendSMS(
      user.phone,
      `📦 ShopLux: Order ${order.orderNumber} is now ${order.status.toUpperCase()}. ${order.trackingNumber ? `Tracking: ${order.trackingNumber}` : ''}`
    );
  }
};

module.exports = {
  sendEmail,
  sendSMS,
  notifyOrderConfirmation,
  notifyWelcome,
  notifyStatusUpdate,
};
