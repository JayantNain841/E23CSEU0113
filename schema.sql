CREATE DATABASE notification_system;

USE notification_system;

CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE notifications (
    id VARCHAR(100) PRIMARY KEY,
    type VARCHAR(50) NOT NULL,
    message TEXT NOT NULL,
    priority INT DEFAULT 0,
    is_read BOOLEAN DEFAULT FALSE,
    timestamp DATETIME NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE user_notifications (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    notification_id VARCHAR(100) NOT NULL,
    read_status BOOLEAN DEFAULT FALSE,
    received_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE,

    FOREIGN KEY (notification_id)
        REFERENCES notifications(id)
        ON DELETE CASCADE
);

CREATE INDEX idx_notification_type
ON notifications(type);

CREATE INDEX idx_notification_priority
ON notifications(priority);

CREATE INDEX idx_notification_timestamp
ON notifications(timestamp);

INSERT INTO notifications (
    id,
    type,
    message,
    priority,
    is_read,
    timestamp
)
VALUES
(
    'N001',
    'Placement',
    'Microsoft placement drive scheduled tomorrow',
    3,
    FALSE,
    NOW()
),
(
    'N002',
    'Result',
    'Mid semester results published',
    2,
    FALSE,
    NOW()
),
(
    'N003',
    'Event',
    'Hackathon registration open',
    1,
    FALSE,
    NOW()
);
Fetch all notifications
SELECT *
FROM notifications;

SELECT *
FROM notifications
WHERE type = 'Placement';

SELECT *
FROM notifications
ORDER BY priority DESC, timestamp DESC;

SELECT *
FROM notifications
LIMIT 10 OFFSET 0;