
-- Leave Management System Database Schema
CREATE DATABASE IF NOT EXISTS leave_management;
USE leave_management;

-- Companies table
CREATE TABLE companies (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    address TEXT,
    phone VARCHAR(20),
    email VARCHAR(255),
    website VARCHAR(255),
    is_active TINYINT(1) DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Departments table
CREATE TABLE departments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    company_id INT,
    manager_id INT,
    is_active TINYINT(1) DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (company_id) REFERENCES companies(id)
);

-- Users table
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    full_name VARCHAR(255) NOT NULL,
    role ENUM('Admin', 'HR', 'Employee') DEFAULT 'Employee',
    company_id INT,
    department_id INT,
    phone VARCHAR(20),
    address TEXT,
    hire_date DATE,
    is_active TINYINT(1) DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (company_id) REFERENCES companies(id),
    FOREIGN KEY (department_id) REFERENCES departments(id)
);

-- Add foreign key for department manager
ALTER TABLE departments ADD FOREIGN KEY (manager_id) REFERENCES users(id);

-- Leave Types table
CREATE TABLE leave_types (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    days_allowed INT DEFAULT 0,
    is_active TINYINT(1) DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Leave Requests table
CREATE TABLE leave_requests (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    leave_type_id INT NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    days_requested INT NOT NULL,
    reason TEXT,
    status ENUM('Pending', 'Approved', 'Rejected') DEFAULT 'Pending',
    approved_by INT,
    approved_date TIMESTAMP NULL,
    remarks TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (leave_type_id) REFERENCES leave_types(id),
    FOREIGN KEY (approved_by) REFERENCES users(id)
);

-- Insert sample companies
INSERT INTO companies (name, address, phone, email, website) VALUES
('Tech Solutions Inc', '123 Tech Street, Silicon Valley, CA', '+1-555-0001', 'info@techsolutions.com', 'www.techsolutions.com'),
('Global Enterprises', '456 Business Ave, New York, NY', '+1-555-0002', 'contact@globalenterprises.com', 'www.globalenterprises.com'),
('Innovation Corp', '789 Innovation Blvd, Austin, TX', '+1-555-0003', 'hello@innovationcorp.com', 'www.innovationcorp.com');

-- Insert sample departments
INSERT INTO departments (name, description, company_id) VALUES
('Human Resources', 'Manages employee relations and company policies', 1),
('Information Technology', 'Handles all technology infrastructure and development', 1),
('Administration', 'Manages administrative tasks and operations', 1),
('Human Resources', 'Employee management and HR policies', 2),
('Information Technology', 'Technology and software development', 2),
('Finance', 'Financial planning and accounting', 2),
('Human Resources', 'HR operations and employee services', 3),
('Engineering', 'Product development and engineering', 3),
('Marketing', 'Marketing and brand management', 3);

-- Insert sample users (passwords are hashed versions of 'password123')
INSERT INTO users (username, email, password, full_name, role, company_id, department_id, phone, address, hire_date) VALUES
('admin', 'admin@system.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'System Administrator', 'Admin', 1, 1, '+1-555-1001', '123 Admin St', '2023-01-01'),
('hr_manager', 'hr@techsolutions.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Sarah Johnson', 'HR', 1, 1, '+1-555-1002', '456 HR Ave', '2023-02-01'),
('it_manager', 'it@techsolutions.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Mike Davis', 'HR', 1, 2, '+1-555-1003', '789 IT Blvd', '2023-02-15'),
('john_doe', 'john.doe@techsolutions.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'John Doe', 'Employee', 1, 2, '+1-555-1004', '321 Employee St', '2023-03-01'),
('jane_smith', 'jane.smith@techsolutions.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Jane Smith', 'Employee', 1, 2, '+1-555-1005', '654 Worker Ave', '2023-03-15'),
('hr_global', 'hr@globalenterprises.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Lisa Wilson', 'HR', 2, 4, '+1-555-2001', '111 Global St', '2023-01-15'),
('dev_global', 'dev@globalenterprises.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Robert Brown', 'Employee', 2, 5, '+1-555-2002', '222 Dev Ave', '2023-04-01'),
('finance_global', 'finance@globalenterprises.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Emily Taylor', 'Employee', 2, 6, '+1-555-2003', '333 Finance Blvd', '2023-04-15'),
('hr_innovation', 'hr@innovationcorp.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'David Lee', 'HR', 3, 7, '+1-555-3001', '444 Innovation St', '2023-02-01'),
('engineer_innovation', 'engineer@innovationcorp.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Amy Chen', 'Employee', 3, 8, '+1-555-3002', '555 Engineer Ave', '2023-05-01');

-- Update department managers
UPDATE departments SET manager_id = 2 WHERE id = 1;
UPDATE departments SET manager_id = 3 WHERE id = 2;
UPDATE departments SET manager_id = 6 WHERE id = 4;
UPDATE departments SET manager_id = 9 WHERE id = 7;

-- Insert leave types
INSERT INTO leave_types (name, description, days_allowed) VALUES
('Sick Leave', 'Leave for medical reasons and illness', 10),
('Casual Leave', 'Leave for personal matters and short breaks', 12),
('Earned Leave', 'Annual leave earned through service', 21),
('Maternity Leave', 'Leave for maternity purposes', 90),
('Paternity Leave', 'Leave for paternity purposes', 15),
('Emergency Leave', 'Leave for emergency situations', 5),
('Study Leave', 'Leave for educational purposes', 30),
('Compassionate Leave', 'Leave for family emergencies and bereavement', 7);

-- Insert sample leave requests
INSERT INTO leave_requests (user_id, leave_type_id, start_date, end_date, days_requested, reason, status, approved_by, approved_date, remarks) VALUES
(4, 1, '2024-01-15', '2024-01-17', 3, 'Flu and fever', 'Approved', 2, '2024-01-10 10:30:00', 'Get well soon'),
(5, 2, '2024-01-20', '2024-01-22', 3, 'Personal work', 'Approved', 2, '2024-01-18 14:15:00', 'Approved for personal reasons'),
(4, 3, '2024-02-10', '2024-02-14', 5, 'Family vacation', 'Pending', NULL, NULL, NULL),
(7, 1, '2024-01-25', '2024-01-26', 2, 'Doctor appointment', 'Approved', 6, '2024-01-23 09:45:00', 'Medical leave approved'),
(8, 2, '2024-02-05', '2024-02-07', 3, 'Wedding to attend', 'Rejected', 6, '2024-02-01 16:20:00', 'Already too many leaves this month'),
(10, 3, '2024-03-01', '2024-03-15', 15, 'Annual vacation', 'Pending', NULL, NULL, NULL),
(4, 2, '2024-03-10', '2024-03-12', 3, 'House relocation', 'Pending', NULL, NULL, NULL),
(5, 1, '2024-02-20', '2024-02-21', 2, 'Medical checkup', 'Approved', 2, '2024-02-18 11:00:00', 'Health comes first'),
(7, 3, '2024-04-01', '2024-04-10', 10, 'Spring break vacation', 'Pending', NULL, NULL, NULL),
(10, 2, '2024-02-28', '2024-03-01', 2, 'Personal matters', 'Approved', 9, '2024-02-26 13:30:00', 'Approved for personal work');

-- Create indexes for better performance
CREATE INDEX idx_users_company_dept ON users(company_id, department_id);
CREATE INDEX idx_leave_requests_user ON leave_requests(user_id);
CREATE INDEX idx_leave_requests_status ON leave_requests(status);
CREATE INDEX idx_leave_requests_dates ON leave_requests(start_date, end_date);

-- Views for reporting
CREATE VIEW leave_summary AS
SELECT 
    u.full_name as employee_name,
    c.name as company_name,
    d.name as department_name,
    lt.name as leave_type,
    lr.start_date,
    lr.end_date,
    lr.days_requested,
    lr.status,
    lr.created_at as applied_date
FROM leave_requests lr
JOIN users u ON lr.user_id = u.id
JOIN companies c ON u.company_id = c.id
JOIN departments d ON u.department_id = d.id
JOIN leave_types lt ON lr.leave_type_id = lt.id;

-- View for pending approvals
CREATE VIEW pending_approvals AS
SELECT 
    lr.id,
    u.full_name as employee_name,
    u.username,
    c.name as company_name,
    d.name as department_name,
    lt.name as leave_type,
    lr.start_date,
    lr.end_date,
    lr.days_requested,
    lr.reason,
    lr.created_at as applied_date
FROM leave_requests lr
JOIN users u ON lr.user_id = u.id
JOIN companies c ON u.company_id = c.id
JOIN departments d ON u.department_id = d.id
JOIN leave_types lt ON lr.leave_type_id = lt.id
WHERE lr.status = 'Pending';
