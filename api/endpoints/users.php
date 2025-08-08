<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");
header("Access-Control-Max-Age: 3600");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

include_once '../config/database.php';
include_once '../models/User.php';

$database = new Database();
$db = $database->getConnection();
$user = new User($db);

// Assume session is started and user role is set in the session
// For demonstration, let's simulate a session with a role
// In a real application, session_start() would be called at the beginning of the script
// $_SESSION['role'] = 'Admin'; // Example role

$request_method = $_SERVER["REQUEST_METHOD"];

switch($request_method) {
    case 'GET':
        if(isset($_GET['id'])) {
            $user->id = $_GET['id'];
            $user_data = $user->readOne();
            if($user_data) {
                http_response_code(200);
                echo json_encode($user_data);
            } else {
                http_response_code(404);
                echo json_encode(array("message" => "User not found."));
            }
        } else {
            // Get all users (admin, HR, Manager only)
            if (!isset($_SESSION['role']) || ($_SESSION['role'] !== 'Admin' && $_SESSION['role'] !== 'HR' && $_SESSION['role'] !== 'Manager')) {
                http_response_code(403);
                echo json_encode(['success' => false, 'message' => 'Access denied']);
                exit;
            }

            $users = $user->getAllUsers();
            echo json_encode(['success' => true, 'users' => $users]);
        }
        break;

    case 'POST':
        $data = json_decode(file_get_contents("php://input"));

        // Registration endpoint
        if(isset($data->email) && !empty($data->email) && !empty($data->password) && !empty($data->first_name) && !empty($data->last_name)) {
            $user->first_name = $data->first_name;
            $user->last_name = $data->last_name;
            $user->email = $data->email;
            $user->password = $data->password; // Password should be hashed before storing
            $user->role = isset($data->role) ? $data->role : 'Employee'; // Default role for registration
            $user->is_active = 1; // New users are active by default

            // Ensure role is set correctly for non-admin registration
            if (!isset($data->role) || $data->role === 'Admin' || $data->role === 'Manager' || $data->role === 'HR') {
                 if (!isset($_SESSION['role']) || ($_SESSION['role'] !== 'Admin' && $_SESSION['role'] !== 'HR')) {
                     $user->role = 'Employee'; // Force role to Employee if not Admin/HR
                 }
            }

            if($user->create()) {
                http_response_code(201);
                echo json_encode(array("message" => "User registered successfully."));
            } else {
                http_response_code(503);
                echo json_encode(array("message" => "Unable to register user. Email might be taken."));
            }
        } else {
            http_response_code(400);
            echo json_encode(array("message" => "Unable to register user. Data is incomplete."));
        }
        break;

    case 'PUT':
        // Update user role or status (admin, HR only)
        if (!isset($_SESSION['role']) || ($_SESSION['role'] !== 'Admin' && $_SESSION['role'] !== 'HR')) {
            http_response_code(403);
            echo json_encode(['success' => false, 'message' => 'Access denied']);
            exit;
        }

        $input = json_decode(file_get_contents('php://input'), true);

        if (!$input || !isset($input['action'])) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'Invalid input']);
            exit;
        }

        try {
            if ($input['action'] === 'update_role') {
                if (!isset($input['user_id']) || !isset($input['role'])) {
                    throw new Exception('User ID and role are required');
                }

                // Prevent regular users from assigning admin/HR roles if they are not admin/HR themselves
                if ((!isset($_SESSION['role']) || ($_SESSION['role'] !== 'Admin' && $_SESSION['role'] !== 'HR')) &&
                    ($input['role'] === 'Admin' || $input['role'] === 'HR')) {
                    throw new Exception('You do not have permission to assign this role.');
                }

                $result = $user->updateRole($input['user_id'], $input['role']);

                if ($result) {
                    echo json_encode(['success' => true, 'message' => 'User role updated successfully']);
                } else {
                    throw new Exception('Failed to update user role');
                }

            } elseif ($input['action'] === 'update_status') {
                if (!isset($input['user_id']) || !isset($input['is_active'])) {
                    throw new Exception('User ID and status are required');
                }

                $result = $user->updateStatus($input['user_id'], $input['is_active']);

                if ($result) {
                    echo json_encode(['success' => true, 'message' => 'User status updated successfully']);
                } else {
                    throw new Exception('Failed to update user status');
                }

            } else {
                throw new Exception('Invalid action');
            }

        } catch (Exception $e) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => $e->getMessage()]);
        }
        break;

    case 'DELETE':
        // Assuming a delete user endpoint might be needed by admin
        // For now, let's only allow GET and PUT for user management
        http_response_code(405);
        echo json_encode(array("message" => "Method not allowed for DELETE."));
        break;

    default:
        http_response_code(405);
        echo json_encode(array("message" => "Method not allowed."));
        break;
}
?>