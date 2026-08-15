CREATE DATABASE homecare_db;
USE homecare_db;


CREATE TABLE appointments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    
    patient_name VARCHAR(100) NOT NULL,
    contact_number VARCHAR(20) NOT NULL,
    email VARCHAR(100),

    address TEXT NOT NULL,
    location TEXT NOT NULL,

    service_required VARCHAR(100) NOT NULL,

    preferred_date DATE,
    care_duration VARCHAR(50),

    additional_notes TEXT,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


CREATE TABLE career_applications (
    id INT NOT NULL AUTO_INCREMENT,
    full_name VARCHAR(100) NOT NULL,
    phone VARCHAR(10) NOT NULL,
    email VARCHAR(100) NOT NULL,
    position VARCHAR(100) NOT NULL,
    qualification VARCHAR(100) DEFAULT NULL,
    experience VARCHAR(50) DEFAULT NULL,
    about TEXT DEFAULT NULL,
    created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
    
    PRIMARY KEY (id)
);


CREATE TABLE feedback (
    id INT NOT NULL AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    rating INT NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id)
);