<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Max-Age: 3600");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

include_once '../config/database.php';
include_once '../models/User.php';

$input = json_decode(file_get_contents('php://input'), true);

if (empty($input['email']) || empty($input['password'])) {
    http_response_code(400);
    echo json_encode(array("message" => "Unable to login. Data is incomplete."));
    exit;
}

$database = new Database();
$db = $database->getConnection();
$user = new User($db);

// Attempt to login with email
$result = $user->login($input['email'], $input['password']);

if ($result) {
    // Start session and store user data
    if (session_status() == PHP_SESSION_NONE) {
        session_start();
    }

    $_SESSION['user_id'] = $result['id'];
    $_SESSION['username'] = $result['username'];
    $_SESSION['role'] = $result['role'];

    // Generate a simple token (in production, use JWT)
    $token = base64_encode($result['id'] . ':' . time() . ':' . $result['role']);

    http_response_code(200);
    echo json_encode([
        'success' => true,
        'message' => 'Login successful',
        'user' => $result,
        'token' => $token
    ]);
} else {
    http_response_code(401);
    echo json_encode(array("message" => "Login failed. Invalid credentials."));
}
?>