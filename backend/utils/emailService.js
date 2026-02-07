// Email service for notifications (future implementation)
// Can be integrated with SendGrid, Mailgun, or AWS SES

const sendEmail = async ({ to, subject, html, text }) => {
  // TODO: Implement email sending
  // For now, just log
  console.log('📧 Email would be sent:', { to, subject });
  
  // Example with SendGrid:
  // const sgMail = require('@sendgrid/mail');
  // sgMail.setApiKey(process.env.SENDGRID_API_KEY);
  // await sgMail.send({ to, from: 'noreply@oceanlink.org', subject, html, text });
};

const sendWelcomeEmail = async (user) => {
  await sendEmail({
    to: user.email,
    subject: 'Welcome to OceanLink! 🌊',
    html: `
      <h1>Welcome ${user.name}!</h1>
      <p>Thank you for joining OceanLink and helping protect our oceans.</p>
      <p>Your role: ${user.role}</p>
      <p>Start earning sustainability points by:</p>
      <ul>
        <li>Reporting ocean garbage</li>
        <li>Creating sustainable listings (fishers)</li>
        <li>Purchasing from eco-friendly sellers</li>
      </ul>
      <p>Together, we can make a difference! 🐠</p>
    `,
    text: `Welcome ${user.name}! Thank you for joining OceanLink.`
  });
};

const sendGarbageCleanedNotification = async (report, reporter) => {
  await sendEmail({
    to: reporter.email,
    subject: '🎉 Your garbage report has been cleaned!',
    html: `
      <h1>Great News!</h1>
      <p>The garbage you reported at ${report.location.address} has been marked as cleaned!</p>
      <p>You've earned:</p>
      <ul>
        <li>+50 Points</li>
        <li>+5 Sustainability Score</li>
      </ul>
      <p>Thank you for helping keep our oceans clean! 🌊</p>
    `,
    text: `Your garbage report has been cleaned! You earned +50 points and +5 sustainability score.`
  });
};

const sendPurchaseConfirmation = async (listing, buyer) => {
  await sendEmail({
    to: buyer.email,
    subject: '✅ Purchase Confirmation - OceanLink',
    html: `
      <h1>Purchase Confirmed!</h1>
      <p>You've successfully purchased:</p>
      <ul>
        <li>Species: ${listing.species}</li>
        <li>Quantity: ${listing.quantity} kg</li>
        <li>Price: ₹${listing.price}/kg</li>
        <li>Total: ₹${listing.quantity * listing.price}</li>
      </ul>
      <p>Seller: ${listing.seller.name}</p>
      <p>Thank you for supporting sustainable fishing! 🐟</p>
    `,
    text: `Purchase confirmed: ${listing.quantity}kg of ${listing.species} for ₹${listing.quantity * listing.price}`
  });
};

module.exports = {
  sendEmail,
  sendWelcomeEmail,
  sendGarbageCleanedNotification,
  sendPurchaseConfirmation
};
