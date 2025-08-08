
<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");
header("Access-Control-Max-Age: 3600");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

include_once '../config/database.php';
include_once '../models/LeaveType.php';

$database = new Database();
$db = $database->getConnection();
$leave_type = new LeaveType($db);

$request_method = $_SERVER["REQUEST_METHOD"];

switch($request_method) {
    case 'GET':
        if(isset($_GET['id'])) {
            $leave_type->id = $_GET['id'];
            $leave_type_data = $leave_type->readOne();
            if($leave_type_data) {
                http_response_code(200);
                echo json_encode($leave_type_data);
            } else {
                http_response_code(404);
                echo json_encode(array("message" => "Leave type not found."));
            }
        } else {
            $stmt = $leave_type->read();
            $leave_types_arr = array();
            
            while($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
                extract($row);
                $leave_type_item = array(
                    "id" => $id,
                    "name" => $name,
                    "description" => $description,
                    "days_allowed" => $days_allowed,
                    "is_active" => $is_active,
                    "created_at" => $created_at
                );
                array_push($leave_types_arr, $leave_type_item);
            }
            
            http_response_code(200);
            echo json_encode($leave_types_arr);
        }
        break;
        
    case 'POST':
        $data = json_decode(file_get_contents("php://input"));
        
        if(!empty($data->name)) {
            $leave_type->name = $data->name;
            $leave_type->description = isset($data->description) ? $data->description : null;
            $leave_type->days_allowed = isset($data->days_allowed) ? $data->days_allowed : 0;
            
            if($leave_type->create()) {
                http_response_code(201);
                echo json_encode(array("message" => "Leave type created successfully."));
            } else {
                http_response_code(503);
                echo json_encode(array("message" => "Unable to create leave type."));
            }
        } else {
            http_response_code(400);
            echo json_encode(array("message" => "Unable to create leave type. Data is incomplete."));
        }
        break;
        
    case 'PUT':
        $data = json_decode(file_get_contents("php://input"));
        
        if(!empty($data->id)) {
            $leave_type->id = $data->id;
            $leave_type->name = $data->name;
            $leave_type->description = $data->description;
            $leave_type->days_allowed = $data->days_allowed;
            
            if($leave_type->update()) {
                http_response_code(200);
                echo json_encode(array("message" => "Leave type updated successfully."));
            } else {
                http_response_code(503);
                echo json_encode(array("message" => "Unable to update leave type."));
            }
        } else {
            http_response_code(400);
            echo json_encode(array("message" => "Unable to update leave type. Data is incomplete."));
        }
        break;
        
    case 'DELETE':
        $data = json_decode(file_get_contents("php://input"));
        
        if(!empty($data->id)) {
            $leave_type->id = $data->id;
            
            if($leave_type->delete()) {
                http_response_code(200);
                echo json_encode(array("message" => "Leave type deleted successfully."));
            } else {
                http_response_code(503);
                echo json_encode(array("message" => "Unable to delete leave type."));
            }
        } else {
            http_response_code(400);
            echo json_encode(array("message" => "Unable to delete leave type. Data is incomplete."));
        }
        break;
        
    default:
        http_response_code(405);
        echo json_encode(array("message" => "Method not allowed."));
        break;
}
?>
