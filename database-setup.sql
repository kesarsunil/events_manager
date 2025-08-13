-- Create the database if it doesn't exist
CREATE DATABASE IF NOT EXISTS kesarsunil;

USE kesarsunil;

-- Create kes table if it doesn't exist
CREATE TABLE IF NOT EXISTS kes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert a test user (replace 'your_actual_password' with the password you want to use)
INSERT INTO kes (email, password) VALUES 
('99230041026@klu.ac.in', 'your_actual_password')
ON DUPLICATE KEY UPDATE password = VALUES(password);