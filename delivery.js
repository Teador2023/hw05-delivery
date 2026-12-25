
 // delivery.js - Calculates delivery cost based on order total, distance and membership.
 // Rules: Delivery is free for members or orders of 50 GEL or more.
 // Otherwise, delivery costs 3 GEL + 0.5 GEL per kilometer.

// data
const orderTotal = 42;
const distanceKm = 6;
const isMember = false;

// calculation
let deliveryFee = 3 + (distanceKm * 0.5);

// decision
let isFreeDelivery;

if (isMember === true || orderTotal >= 50) {
  isFreeDelivery = true;
  deliveryFee = 0;
} else {
  isFreeDelivery = false;
}

// result
let message = `Order total: ${orderTotal} GEL. `;

if (isFreeDelivery) {
  message += `Delivery is FREE!`;
} else {
  message += `Delivery fee: ${deliveryFee} GEL.`;
}

console.log(message);
