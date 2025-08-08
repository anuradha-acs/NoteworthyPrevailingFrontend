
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
            $stmt = $user->read();
            $users_arr = array();
            
            while($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
                extract($row);
                $user_item = array(
                    "id" => $id,
                    "username" => $username,
                    "email" => $email,
                    "full_name" => $full_name,
                    "role" => $role,
                    "company_id" => $company_id,
                    "company_name" => $company_name,
                    "department_id" => $department_id,
                    "department_name" => $department_name,
                    "phone" => $phone,
                    "address" => $address,
                    "hire_date" => $hire_date,
                    "is_active" => $is_active,
                    "created_at" => $created_at
                );
                array_push($users_arr, $user_item);
            }
            
            http_response_code(200);
            echo json_encode($users_arr);
        }
        break;
        
    case 'POST':
        $data = json_decode(file_get_contents("php://input"));
        
        if(!empty($data->username) && !empty($data->email) && !empty($data->password) && !empty($data->full_name)) {
            $user->username = $data->username;
            $user->email = $data->email;
            $user->password = $data->password;
            $user->full_name = $data->full_name;
            $user->role = isset($data->role) ? $data->role : 'Employee';
            $user->company_id = isset($data->company_id) ? $data->company_id : null;
            $user->department_id = isset($data->department_id) ? $data->department_id : null;
            $user->phone = isset($data->phone) ? $data->phone : null;
            $user->address = isset($data->address) ? $data->address : null;
            $user->hire_date = isset($data->hire_date) ? $data->hire_date : date('Y-m-d');
            
            if($user->create()) {
                http_response_code(201);
                echo json_encode(array("message" => "User created successfully."));
            } else {
                http_response_code(503);
                echo json_encode(array("message" => "Unable to create user."));
            }
        } else {
            http_response_code(400);
            echo json_encode(array("message" => "Unable to create user. Data is incomplete."));
        }
        break;
        
    case 'PUT':
        $data = json_decode(file_get_contents("php://input"));
        
        if(!empty($data->id)) {
            $user->id = $data->id;
            $user->username = $data->username;
            $user->email = $data->email;
            $user->full_name = $data->full_name;
            $user->role = $data->role;
            $user->company_id = $data->company_id;
            $user->department_id = $data->department_id;
            $user->phone = $data->phone;
            $user->address = $data->address;
            $user->hire_date = $data->hire_date;
            $user->is_active = isset($data->is_active) ? $data->is_active : 1;
            
            if($user->update()) {
                http_response_code(200);
                echo json_encode(array("message" => "User updated successfully."));
            } else {
                http_response_code(503);
                echo json_encode(array("message" => "Unable to update user."));
            }
        } else {
            http_response_code(400);
            echo json_encode(array("message" => "Unable to update user. Data is incomplete."));
        }
        break;
        
    case 'DELETE':
        $data = json_decode(file_get_contents("php://input"));
        
        if(!empty($data->id)) {
            $user->id = $data->id;
            
            if($user->delete()) {
                http_response_code(200);
                echo json_encode(array("message" => "User deleted successfully."));
            } else {
                http_response_code(503);
                echo json_encode(array("message" => "Unable to delete user."));
            }
        } else {
            http_response_code(400);
            echo json_encode(array("message" => "Unable to delete user. Data is incomplete."));
        }
        break;
        
    default:
        http_response_code(405);
        echo json_encode(array("message" => "Method not allowed."));
        break;
}
?>
