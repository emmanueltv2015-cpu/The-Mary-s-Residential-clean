// CONTACT FORM
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Message sent successfully!");
  this.reset();
});

// BOOKING
function bookNow() {
  alert("Booking confirmed! (Demo version)");
}

// PAYPAL
paypal.Buttons({
  createOrder: function(data, actions) {
    return actions.order.create({
      purchase_units: [{
        amount: {
          value: "75.00"
        }
      }]
    });
  },
  onApprove: function(data, actions) {
    return actions.order.capture().then(function(details) {
      alert("Payment completed by " + details.payer.name.given_name);
    });
  }
}).render("#paypal-button-container");

// STRIPE
var stripe = Stripe("YOUR_STRIPE_PUBLISHABLE_KEY");

document.getElementById("stripeBtn").addEventListener("click", function () {
  stripe.redirectToCheckout({
    lineItems: [{
      price: "YOUR_STRIPE_PRICE_ID",
      quantity: 1
    }],
    mode: "payment",
    successUrl: window.location.href,
    cancelUrl: window.location.href
  });
});
