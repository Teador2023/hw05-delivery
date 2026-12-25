# HW05 – Delivery Cost Calculator

## Project Description

This JavaScript program calculates delivery fees based on order total, delivery distance, and customer membership status.

## Delivery Pricing Rules

- Free delivery for members.
- Free delivery for orders of 50 GEL or more.
- Otherwise, delivery costs 3 GEL + 0.5 GEL per kilometer.

## Program Structure

The program consists of four parts:

1. **Data** – Stores order total, distance, and membership status.
2. **Calculation** – Calculates the delivery fee.
3. **Decision** – Determines whether delivery is free.
4. **Result** – Prints the final message using a template literal.

## Test Cases and Results

| Test Case | Order Total | Distance | Member | Expected Output |
|---|---:|---:|---|---|
| Member | 30 GEL | 4 km | true | Order total: 30 GEL. Delivery is FREE! |
| Large order | 65 GEL | 8 km | false | Order total: 65 GEL. Delivery is FREE! |
| Small order, far distance | 30 GEL | 10 km | false | Order total: 30 GEL. Delivery fee: 8 GEL. |

## Error Encountered

**Error Type:** ReferenceError

**Problem:** I accidentally used `distnaceKm` instead of `distanceKm`.

**Error Message:** ReferenceError: distnaceKm is not defined.

**Solution:** I corrected the variable name to `distanceKm`. The program worked correctly after fixing the typo.

## How to Run

```bash
node delivery.js
```

## Technologies

- JavaScript
- Node.js
