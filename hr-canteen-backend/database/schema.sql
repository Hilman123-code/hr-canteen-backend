-- =====================================================
-- PEPS-JV HR Survey Canteen — Database Schema
-- Import via cPanel > phpMyAdmin
-- =====================================================

-- Data pekerja sedia ada (import/isi guna phpMyAdmin > Insert,
-- atau Import CSV kalau data awak dalam bentuk Excel/CSV)
CREATE TABLE IF NOT EXISTS employees (
    id INT AUTO_INCREMENT PRIMARY KEY,
    employee_no VARCHAR(30) NOT NULL UNIQUE,
    full_name VARCHAR(150) NOT NULL,
    department VARCHAR(100) DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE INDEX idx_employees_name ON employees (full_name);

-- Rekod setiap staff yang isi survey canteen
CREATE TABLE IF NOT EXISTS survey_responses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    employee_id INT NOT NULL,
    shift ENUM('D','N','Normal') NOT NULL,
    allergy_chicken TINYINT(1) NOT NULL DEFAULT 0,
    allergy_fish TINYINT(1) NOT NULL DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_survey_employee FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE INDEX idx_survey_employee_date ON survey_responses (employee_id, created_at);

-- Akaun admin HR untuk dashboard
CREATE TABLE IF NOT EXISTS admins (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- =====================================================
-- Seed 1 akaun admin default.
-- Email: admin@pjvbk.com.my | Password: ChangeMe123!
-- WAJIB tukar password ni lepas login pertama.
-- =====================================================
INSERT INTO admins (full_name, email, password_hash)
VALUES ('HR Admin', 'admin@pjvbk.com.my', '$2b$10$o05FOG8d4yAVHoGtgeKt2.Lhaaebqruba8hucTmUiUxA973SHi/6q');

-- =====================================================
-- Contoh data pekerja (PADAM baris ni, ganti dengan data
-- sebenar awak lepas import).
-- =====================================================
INSERT INTO employees (employee_no, full_name, department) VALUES
('EMP001', 'Ahmad Bin Ali', 'Production'),
('EMP002', 'Muhammad Hilman', 'Engineering'),
('EMP003', 'Farouq', 'QA');
