-- ORBITLINK V1
-- Database Validation Tests
-- Run each test separately.
-- All test changes are rolled back.


-- TEST 1: CHECK CONSTRAINT
-- Expected: Negative stock must be rejected.

BEGIN;

UPDATE services
SET stock = -5
WHERE name = 'S-Band Communication';

ROLLBACK;


-- TEST 2: UNIQUE CONSTRAINT
-- Expected: Duplicate email addresses must be rejected.

BEGIN;

INSERT INTO users (firebase_uid, name, email)
VALUES ('test_uid_001', 'Test User', 'test@example.com');

INSERT INTO users (firebase_uid, name, email)
VALUES ('test_uid_002', 'Test User 2', 'test@example.com');

ROLLBACK;


-- TEST 3: NOT NULL CONSTRAINT
-- Expected: Users cannot be created without a name.

BEGIN;

INSERT INTO users (firebase_uid, name, email)
VALUES ('test_uid_003', NULL, 'test3@example.com');

ROLLBACK;


-- TEST 4: FOREIGN KEY CONSTRAINT
-- Expected: Orders cannot reference nonexistent users.

BEGIN;

INSERT INTO orders (user_id, total_price)
VALUES (999999, 50.00);

ROLLBACK;


-- TEST 5: TRANSACTION AND ROLLBACK
-- Expected: Stock must return to its original value.

SELECT name, stock
FROM services
WHERE name = 'S-Band Communication';

BEGIN;

UPDATE services
SET stock = stock - 1
WHERE name = 'S-Band Communication';

SELECT name, stock
FROM services
WHERE name = 'S-Band Communication';

ROLLBACK;

SELECT name, stock
FROM services
WHERE name = 'S-Band Communication';


-- FINAL DATA VALIDATION
-- Expected: 6 services and no remaining test records.

SELECT COUNT(*) FROM users;
SELECT COUNT(*) FROM services;
SELECT COUNT(*) FROM orders;
SELECT COUNT(*) FROM order_items;
SELECT COUNT(*) FROM questions;