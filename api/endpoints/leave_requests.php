
<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");
header("Access-Control-Max-Age: 3600");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

include_once '../config/database.php';
include_once '../models/LeaveRequest.php';

$database = new Database();
$db = $database->getConnection();
$leave_request = new LeaveRequest($db);

$request_method = $_SERVER["REQUEST_METHOD"];

switch($request_method) {
    case 'GET':
        if(isset($_GET['id'])) {
            $leave_request->id = $_GET['id'];
            $leave_request_data = $leave_request->readOne();
            if($leave_request_data) {
                http_response_code(200);
                echo json_encode($leave_request_data);
            } else {
                http_response_code(404);
                echo json_encode(array("message" => "Leave request not found."));
            }
        } else if(isset($_GET['user_id'])) {
            $leave_request->user_id = $_GET['user_id'];
            $stmt = $leave_request->readByUser();
            $leave_requests_arr = array();
            
            while($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
                extract($row);
                $leave_request_item = array(
                    "id" => $id,
                    "user_id" => $user_id,
                    "employee_name" => $employee_name,
                    "employee_username" => $employee_username,
                    "leave_type_id" => $leave_type_id,
                    "leave_type_name" => $leave_type_name,
                    "days_allowed" => $days_allowed,
                    "start_date" => $start_date,
                    "end_date" => $end_date,
                    "days_requested" => $days_requested,
                    "reason" => $reason,
                    "status" => $status,
                    "approved_by" => $approved_by,
                    "approved_by_name" => $approved_by_name,
                    "approved_date" => $approved_date,
                    "remarks" => $remarks,
                    "created_at" => $created_at,
                    "updated_at" => $updated_at
                );
                array_push($leave_requests_arr, $leave_request_item);
            }
            
            http_response_code(200);
            echo json_encode($leave_requests_arr);
        } else if(isset($_GET['department_id'])) {
            $leave_request->department_id = $_GET['department_id'];
            $stmt = $leave_request->readByDepartment();
            $leave_requests_arr = array();
            
            while($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
                extract($row);
                $leave_request_item = array(
                    "id" => $id,
                    "user_id" => $user_id,
                    "employee_name" => $employee_name,
                    "employee_username" => $employee_username,
                    "company_name" => $company_name,
                    "department_name" => $department_name,
                    "leave_type_id" => $leave_type_id,
                    "leave_type_name" => $leave_type_name,
                    "days_allowed" => $days_allowed,
                    "start_date" => $start_date,
                    "end_date" => $end_date,
                    "days_requested" => $days_requested,
                    "reason" => $reason,
                    "status" => $status,
                    "approved_by" => $approved_by,
                    "approved_by_name" => $approved_by_name,
                    "approved_date" => $approved_date,
                    "remarks" => $remarks,
                    "created_at" => $created_at,
                    "updated_at" => $updated_at
                );
                array_push($leave_requests_arr, $leave_request_item);
            }
            
            http_response_code(200);
            echo json_encode($leave_requests_arr);
        } else {
            $stmt = $leave_request->read();
            $leave_requests_arr = array();
            
            while($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
                extract($row);
                $leave_request_item = array(
                    "id" => $id,
                    "user_id" => $user_id,
                    "employee_name" => $employee_name,
                    "employee_username" => $employee_username,
                    "company_name" => $company_name,
                    "department_name" => $department_name,
                    "leave_type_id" => $leave_type_id,
                    "leave_type_name" => $leave_type_name,
                    "days_allowed" => $days_allowed,
                    "start_date" => $start_date,
                    "end_date" => $end_date,
                    "days_requested" => $days_requested,
                    "reason" => $reason,
                    "status" => $status,
                    "approved_by" => $approved_by,
                    "approved_by_name" => $approved_by_name,
                    "approved_date" => $approved_date,
                    "remarks" => $remarks,
                    "created_at" => $created_at,
                    "updated_at" => $updated_at
                );
                array_push($leave_requests_arr, $leave_request_item);
            }
            
            http_response_code(200);
            echo json_encode($leave_requests_arr);
        }
        break;
        
    case 'POST':
        $data = json_decode(file_get_contents("php://input"));
        
        if(!empty($data->user_id) && !empty($data->leave_type_id) && !empty($data->start_date) && !empty($data->end_date)) {
            $leave_request->user_id = $data->user_id;
            $leave_request->leave_type_id = $data->leave_type_id;
            $leave_request->start_date = $data->start_date;
            $leave_request->end_date = $data->end_date;
            $leave_request->days_requested = $data->days_requested;
            $leave_request->reason = isset($data->reason) ? $data->reason : '';
            
            if($leave_request->create()) {
                http_response_code(201);
                echo json_encode(array("message" => "Leave request created successfully."));
            } else {
                http_response_code(503);
                echo json_encode(array("message" => "Unable to create leave request."));
            }
        } else {
            http_response_code(400);
            echo json_encode(array("message" => "Unable to create leave request. Data is incomplete."));
        }
        break;
        
    case 'PUT':
        $data = json_decode(file_get_contents("php://input"));
        
        if(!empty($data->id)) {
            if(isset($data->status)) {
                // Update status (approve/reject)
                $leave_request->id = $data->id;
                $leave_request->status = $data->status;
                $leave_request->approved_by = isset($data->approved_by) ? $data->approved_by : null;
                $leave_request->remarks = isset($data->remarks) ? $data->remarks : null;
                
                if($leave_request->updateStatus()) {
                    http_response_code(200);
                    echo json_encode(array("message" => "Leave request status updated successfully."));
                } else {
                    http_response_code(503);
                    echo json_encode(array("message" => "Unable to update leave request status."));
                }
            } else {
                // Update leave request details
                $leave_request->id = $data->id;
                $leave_request->start_date = $data->start_date;
                $leave_request->end_date = $data->end_date;
                $leave_request->days_requested = $data->days_requested;
                $leave_request->reason = $data->reason;
                
                if($leave_request->update()) {
                    http_response_code(200);
                    echo json_encode(array("message" => "Leave request updated successfully."));
                } else {
                    http_response_code(503);
                    echo json_encode(array("message" => "Unable to update leave request."));
                }
            }
        } else {
            http_response_code(400);
            echo json_encode(array("message" => "Unable to update leave request. Data is incomplete."));
        }
        break;
        
    case 'DELETE':
        $data = json_decode(file_get_contents("php://input"));
        
        if(!empty($data->id)) {
            $leave_request->id = $data->id;
            
            if($leave_request->delete()) {
                http_response_code(200);
                echo json_encode(array("message" => "Leave request deleted successfully."));
            } else {
                http_response_code(503);
                echo json_encode(array("message" => "Unable to delete leave request."));
            }
        } else {
            http_response_code(400);
            echo json_encode(array("message" => "Unable to delete leave request. Data is incomplete."));
        }
        break;
        
    default:
        http_response_code(405);
        echo json_encode(array("message" => "Method not allowed."));
        break;
}
?>
