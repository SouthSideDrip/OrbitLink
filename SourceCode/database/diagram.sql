
-- TABLES FOR DATABASE SYSTEM
CREATE TABLE users(
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    firebase_uid VARCHAR(128) NOT NULL UNIQUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE ,
    role VARCHAR(20) NOT NULL DEFAULT 'USER'
          CHECK (role IN ('USER','ADMIN'))
);

CREATE TABLE services(
    id BIGINT  GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR(250) NOT NULL,
    description TEXT NOT NULL,
    price NUMERIC(10,2) NOT NULL
        CHECK( price > 0 ),
    stock INTEGER NOT NULL  DEFAULT 0 
        CHECK(stock >= 0),
    duration_minutes INTEGER NOT NULL
        CHECK (duration_minutes > 0),
    frequency_band VARCHAR(50),
    image_url VARCHAR(500),
    is_active BOOLEAN NOT NULL DEFAULT 'TRUE',
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE orders(
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id BIGINT NOT NULL REFERENCES users(id),
    total_price NUMERIC(12,2) NOT NULL 
        CHECK(total_price > 0),
    purchase_date  TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);


CREATE TABLE order_items(
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    order_id BIGINT NOT NULL REFERENCES orders(id),
    service_id BIGINT NOT NULL REFERENCES services(id),
    quantity INTEGER NOT NULL 
        CHECK( quantity > 0),
    unit_price NUMERIC(10,2) NOT NULL 
        CHECK ( unit_price > 0)
);

CREATE TABLE questions(
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id BIGINT NOT NULL REFERENCES users(id),
    service_id BIGINT NOT NULL REFERENCES services(id),
    question TEXT NOT NULL,
    answer TEXT,
    answered_by BIGINT REFERENCES users(id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    answered_at TIMESTAMPTZ 
);

