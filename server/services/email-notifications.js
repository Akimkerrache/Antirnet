const { sendEmail } = require("./email-service");

function escapeHtml(value) {
  return String(value ?? "—")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatCurrency(value) {
  const amount = Number(value);
  return `${Number.isFinite(amount) ? amount.toLocaleString("fr-FR") : "0"} DZD`;
}

function formatDate(value) {
  if (!value) return "—";

  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "—" : date.toLocaleString("fr-FR");
}

function emailLayout(title, content) {
  return `
    <div style="margin:0;background:#f4f7fb;padding:32px 12px;font-family:Arial,sans-serif;color:#272a2d">
      <div style="max-width:680px;margin:0 auto;border:1px solid #e6eaf0;border-radius:16px;background:#fff;overflow:hidden">
        <div style="background:#347ccb;padding:22px 28px;color:#fff">
          <strong style="font-size:20px">Antirnet</strong>
        </div>
        <div style="padding:28px">
          <h1 style="margin:0 0 20px;font-size:22px">${escapeHtml(title)}</h1>
          ${content}
        </div>
      </div>
    </div>
  `;
}

function detailRow(label, value) {
  return `
    <tr>
      <th style="padding:9px 12px;text-align:left;vertical-align:top;border-bottom:1px solid #e6eaf0;color:#526174">${escapeHtml(label)}</th>
      <td style="padding:9px 12px;vertical-align:top;border-bottom:1px solid #e6eaf0">${escapeHtml(value)}</td>
    </tr>
  `;
}

function emailTable(rows) {
  return `<table style="width:100%;border-collapse:collapse;font-size:14px">${rows.join("")}</table>`;
}

function getOrderItems(order) {
  return Array.isArray(order.cartItems) ? order.cartItems : [];
}

async function sendOrderCreatedNotification(order) {
  const adminEmail = process.env.ADMIN_EMAIL;
  if (!adminEmail) {
    throw new Error("Order notification requires ADMIN_EMAIL");
  }

  const address = order.addressInfo || {};
  const items = getOrderItems(order);
  const textItems = items.map((item, index) => {
    const unitPrice = Number(item.price) || 0;
    const quantity = Number(item.quantity) || 0;
    return `${index + 1}. ${item.title || "Product"} (ID: ${item.productId || "—"}) — ${quantity} × ${formatCurrency(unitPrice)} = ${formatCurrency(unitPrice * quantity)}`;
  });
  const htmlItems = items
    .map((item) => {
      const unitPrice = Number(item.price) || 0;
      const quantity = Number(item.quantity) || 0;
      return `
        <tr>
          <td style="padding:10px 8px;border-bottom:1px solid #e6eaf0">
            <strong>${escapeHtml(item.title)}</strong><br>
            <small style="color:#64748b">Product ID: ${escapeHtml(item.productId)}</small>
          </td>
          <td style="padding:10px 8px;text-align:center;border-bottom:1px solid #e6eaf0">${quantity}</td>
          <td style="padding:10px 8px;text-align:right;border-bottom:1px solid #e6eaf0">${escapeHtml(formatCurrency(unitPrice))}</td>
          <td style="padding:10px 8px;text-align:right;border-bottom:1px solid #e6eaf0">${escapeHtml(formatCurrency(unitPrice * quantity))}</td>
        </tr>
      `;
    })
    .join("");

  const details = [
    ["Order ID", order._id],
    ["Order date", formatDate(order.orderDate)],
    ["Created at", formatDate(order.createdAt)],
    ["Updated at", formatDate(order.updatedAt)],
    ["Order status", order.orderStatus],
    ["Payment method", order.paymentMethod],
    ["Payment status", order.paymentStatus],
    ["Delivery type", order.deliveryType],
    ["Client ID", order.clientId],
    ["Customer email", order.customerEmail],
    ["Seller ID", order.sellerId],
    ["Quick order", order.isQuickOrder ? "Yes" : "No"],
    ["Payment ID", order.paymentId],
    ["Payer ID", order.payerId],
    ["Order update date", formatDate(order.orderUpdateDate)],
    ["Customer name", address.fullName],
    ["Phone", address.phone],
    ["Address", address.address],
    ["Wilaya", address.wilaya || address.city],
    ["Commune", address.commune],
    ["Postal code", address.postalCode],
    ["Address ID", address.addressId],
    ["Delivery notes", address.notes || address.note],
    ["Follow-up calls", order.followUp?.calls],
    ["Follow-up notes", order.followUp?.notes],
  ];

  const text = [
    `New Antirnet order ${order._id}`,
    "",
    ...details.map(([label, value]) => `${label}: ${value || "—"}`),
    "",
    "Products:",
    ...(textItems.length ? textItems : ["No products listed"]),
    "",
    `Total: ${formatCurrency(order.totalAmount)}`,
  ].join("\n");
  const html = emailLayout(
    `New order ${order._id}`,
    `
      ${emailTable(details.map(([label, value]) => detailRow(label, value)))}
      <h2 style="margin:26px 0 10px;font-size:17px">Products</h2>
      <table style="width:100%;border-collapse:collapse;font-size:14px">
        <thead>
          <tr style="background:#f4f7fb">
            <th style="padding:10px 8px;text-align:left">Product</th>
            <th style="padding:10px 8px;text-align:center">Qty</th>
            <th style="padding:10px 8px;text-align:right">Unit price</th>
            <th style="padding:10px 8px;text-align:right">Total</th>
          </tr>
        </thead>
        <tbody>${htmlItems || '<tr><td colspan="4" style="padding:12px">No products listed</td></tr>'}</tbody>
      </table>
      <p style="margin:20px 0 0;text-align:right;font-size:18px;font-weight:bold">
        Total: ${escapeHtml(formatCurrency(order.totalAmount))}
      </p>
    `,
  );

  return sendEmail({
    to: adminEmail,
    subject: `New Antirnet order ${order._id}`,
    text,
    html,
  });
}

function buildWelcomeEmail(user) {
  const name = user.userName || "there";
  return {
    to: user.email,
    subject: "Welcome to Antirnet",
    text: `Hello ${name},\n\nWelcome to Antirnet, your Algerian online marketplace. Your account is ready, and you can now discover products and shop with us.\n\nThank you for joining Antirnet!`,
    html: emailLayout(
      `Welcome to Antirnet, ${name}!`,
      `
        <p style="font-size:15px;line-height:1.6">
          Your account is ready. Discover products from across Algeria and enjoy a simple, secure shopping experience.
        </p>
        <p style="margin:24px 0 0;font-size:15px">Thank you for joining Antirnet!</p>
      `,
    ),
  };
}

function buildAdminRegistrationEmail(user) {
  const details = [
    ["User ID", user._id],
    ["Name", user.userName],
    ["Email", user.email],
    ["Phone", user.phone],
    ["Role", user.role],
    ["Registered", formatDate(new Date())],
  ];

  return {
    to: process.env.ADMIN_EMAIL,
    subject: "New Antirnet account registration",
    text: `A new account has been registered.\n\n${details.map(([label, value]) => `${label}: ${value || "—"}`).join("\n")}`,
    html: emailLayout(
      "New account registration",
      emailTable(details.map(([label, value]) => detailRow(label, value))),
    ),
  };
}

async function sendUserRegistrationNotifications(user) {
  const welcomeEmail = buildWelcomeEmail(user);
  const adminEmail = buildAdminRegistrationEmail(user);

  const [welcome, admin] = await Promise.allSettled([
    sendEmail(welcomeEmail),
    adminEmail.to
      ? sendEmail(adminEmail)
      : Promise.reject(
          new Error("Registration notification requires ADMIN_EMAIL"),
        ),
  ]);

  return { welcome, admin };
}

module.exports = {
  sendOrderCreatedNotification,
  sendUserRegistrationNotifications,
};
