--OrbıtLınk V1
--initial service catalog

INSERT INTO services(
    name,
    description,
    price,
    stock,
    duration_minutes,
    frequency_band,
    image_url
)
VALUES(
    'S-Band Communication',
    'Satellite communication and telemetry access.',
    50.00,
    20,
    30,
    'S-Band',
    '/images/s-band.jpg'
),
(
    'X-Band Data Transfer',
    'High-speed satellite data transmission',
    120.00,
    15,
    60,
    'X-Band',
    '/images/x-band.jpg'
),
(
    'Telemetry Monitoring',
    'Monitor satellite health, temperature, battery status and system performance.',
    200.00,
    10,
    1440,
    NULL,
    '/images/telemetry.jpg'
),
(
    'Ground Station Access',
    'Provides remote access to ground stations for satellite control and data transmission.',
    250.00,
    5,
    120,
    NULL,
    '/images/ground-station.jpg'
),
(
    'UHF Communication',
    'Provides low-data-rate communication and telemetry access for small satellites.',
    35.00,
    30,
    30,
    'UHF',
    '/images/uhf-band.jpg'
),
(
    'Ka-Band Data Transfer',
    'Provides high-capacity satellite communication for large-scale data transmission.',
    350.00,
    8,
    60,
    'Ka-Band',
    '/images/ka-band.jpg'
);
