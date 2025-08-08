
<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");
header("Access-Control-Max-Age: 3600");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

include_once '../config/database.php';
include_once '../models/Department.php';

$database = new Database();
$db = $database->getConnection();
$department = new Department($db);

$request_method = $_SERVER["REQUEST_METHOD"];

switch($request_method) {
    case 'GET':
        if(isset($_GET['id'])) {
            $department->id = $_GET['id'];
            $department_data = $department->readOne();
            if($department_data) {
                http_response_code(200);
                echo json_encode($department_data);
            } else {
                http_response_code(404);
                echo json_encode(array("message" => "Department not found."));
            }
        } else if(isset($_GET['company_id'])) {
            $department->company_id = $_GET['company_id'];
            $stmt = $department->readByCompany();
            $departments_arr = array();
            
            while($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
                extract($row);
                $department_item = array(
                    "id" => $id,
                    "name" => $name,
                    "description" => $description,
                    "company_id" => $company_id,
                    "company_name" => $company_name,
                    "manager_id" => $manager_id,
                    "manager_name" => $manager_name,
                    "is_active" => $is_active,
                    "created_at" => $created_at
                );
                array_push($departments_arr, $department_item);
            }
            
            http_response_code(200);
            echo json_encode($departments_arr);
        } else {
            $stmt = $department->read();
            $departments_arr = array();
            
            while($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
                extract($row);
                $department_item = array(
                    "id" => $id,
                    "name" => $name,
                    "description" => $description,
                    "company_id" => $company_id,
                    "company_name" => $company_name,
                    "manager_id" => $manager_id,
                    "manager_name" => $manager_name,
                    "is_active" => $is_active,
                    "created_at" => $created_at
                );
                array_push($departments_arr, $department_item);
            }
            
            http_response_code(200);
            echo json_encode($departments_arr);
        }
        break;
        
    case 'POST':
        $data = json_decode(file_get_contents("php://input"));
        
        if(!empty($data->name) && !empty($data->company_id)) {
            $department->name = $data->name;
            $department->description = isset($data->description) ? $data->description : null;
            $department->company_id = $data->company_id;
            $department->manager_id = isset($data->manager_id) ? $data->manager_id : null;
            
            if($department->create()) {
                http_response_code(201);
                echo json_encode(array("message" => "Department created successfully."));
            } else {
                http_response_code(503);
                echo json_encode(array("message" => "Unable to create department."));
            }
        } else {
            http_response_code(400);
            echo json_encode(array("message" => "Unable to create department. Data is incomplete."));
        }
        break;
        
    case 'PUT':
        $data = json_decode(file_get_contents("php://input"));
        
        if(!empty($data->id)) {
            $department->id = $data->id;
            $department->name = $data->name;
            $department->description = $data->description;
            $department->company_id = $data->company_id;
            $department->manager_id = $data->manager_id;
            
            if($department->update()) {
                http_response_code(200);
                echo json_encode(array("message" => "Department updated successfully."));
            } else {
                http_response_code(503);
                echo json_encode(array("message" => "Unable to update department."));
            }
        } else {
            http_response_code(400);
            echo json_encode(array("message" => "Unable to update department. Data is incomplete."));
        }
        break;
        
    case 'DELETE':
        $data = json_decode(file_get_contents("php://input"));
        
        if(!empty($data->id)) {
            $department->id = $data->id;
            
            if($department->delete()) {
                http_response_code(200);
                echo json_encode(array("message" => "Department deleted successfully."));
            } else {
                http_response_code(503);
                echo json_encode(array("message" => "Unable to delete department."));
            }
        } else {
            http_response_code(400);
            echo json_encode(array("message" => "Unable to delete department. Data is incomplete."));
        }
        break;
        
    default:
        http_response_code(405);
        echo json_encode(array("message" => "Method not allowed."));
        break;
}
?>
