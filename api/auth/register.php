
<?php
require_once '../config/database.php';
require_once '../models/User.php';

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit;
}

try {
    $input = json_decode(file_get_contents('php://input'), true);
    
    if (!$input) {
        throw new Exception('Invalid input data');
    }
    
    // Validate required fields
    $required_fields = ['first_name', 'last_name', 'email', 'password'];
    foreach ($required_fields as $field) {
        if (empty($input[$field])) {
            throw new Exception(ucfirst(str_replace('_', ' ', $field)) . ' is required');
        }
    }
    
    // Validate email format
    if (!filter_var($input['email'], FILTER_VALIDATE_EMAIL)) {
        throw new Exception('Invalid email format');
    }
    
    // Validate password length
    if (strlen($input['password']) < 6) {
        throw new Exception('Password must be at least 6 characters long');
    }
    
    $database = new Database();
    $db = $database->getConnection();
    $user = new User($db);
    
    // Check if email already exists
    if ($user->emailExists($input['email'])) {
        throw new Exception('Email already exists');
    }
    
    // Set user properties
    $user->first_name = $input['first_name'];
    $user->last_name = $input['last_name'];
    $user->username = strtolower($input['first_name'] . '.' . $input['last_name']);
    $user->email = $input['email'];
    $user->password = password_hash($input['password'], PASSWORD_DEFAULT);
    $user->role = isset($input['role']) ? $input['role'] : 'Employee';
    $user->is_active = true;
    $user->company_id = null;
    $user->department_id = null;
    
    // Create user
    if ($user->create()) {
        echo json_encode([
            'success' => true, 
            'message' => 'User registered successfully'
        ]);
    } else {
        throw new Exception('Failed to create user');
    }
    
} catch (Exception $e) {
    http_response_code(400);
    echo json_encode([
        'success' => false, 
        'message' => $e->getMessage()
    ]);
}
?>
