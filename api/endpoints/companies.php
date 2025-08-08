
<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");
header("Access-Control-Max-Age: 3600");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

include_once '../config/database.php';
include_once '../models/Company.php';

$database = new Database();
$db = $database->getConnection();
$company = new Company($db);

$request_method = $_SERVER["REQUEST_METHOD"];

switch($request_method) {
    case 'GET':
        if(isset($_GET['id'])) {
            $company->id = $_GET['id'];
            $company_data = $company->readOne();
            if($company_data) {
                http_response_code(200);
                echo json_encode($company_data);
            } else {
                http_response_code(404);
                echo json_encode(array("message" => "Company not found."));
            }
        } else {
            $stmt = $company->read();
            $companies_arr = array();
            
            while($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
                extract($row);
                $company_item = array(
                    "id" => $id,
                    "name" => $name,
                    "address" => $address,
                    "phone" => $phone,
                    "email" => $email,
                    "website" => $website,
                    "is_active" => $is_active,
                    "created_at" => $created_at
                );
                array_push($companies_arr, $company_item);
            }
            
            http_response_code(200);
            echo json_encode($companies_arr);
        }
        break;
        
    case 'POST':
        $data = json_decode(file_get_contents("php://input"));
        
        if(!empty($data->name)) {
            $company->name = $data->name;
            $company->address = isset($data->address) ? $data->address : null;
            $company->phone = isset($data->phone) ? $data->phone : null;
            $company->email = isset($data->email) ? $data->email : null;
            $company->website = isset($data->website) ? $data->website : null;
            
            if($company->create()) {
                http_response_code(201);
                echo json_encode(array("message" => "Company created successfully."));
            } else {
                http_response_code(503);
                echo json_encode(array("message" => "Unable to create company."));
            }
        } else {
            http_response_code(400);
            echo json_encode(array("message" => "Unable to create company. Data is incomplete."));
        }
        break;
        
    case 'PUT':
        $data = json_decode(file_get_contents("php://input"));
        
        if(!empty($data->id)) {
            $company->id = $data->id;
            $company->name = $data->name;
            $company->address = $data->address;
            $company->phone = $data->phone;
            $company->email = $data->email;
            $company->website = $data->website;
            
            if($company->update()) {
                http_response_code(200);
                echo json_encode(array("message" => "Company updated successfully."));
            } else {
                http_response_code(503);
                echo json_encode(array("message" => "Unable to update company."));
            }
        } else {
            http_response_code(400);
            echo json_encode(array("message" => "Unable to update company. Data is incomplete."));
        }
        break;
        
    case 'DELETE':
        $data = json_decode(file_get_contents("php://input"));
        
        if(!empty($data->id)) {
            $company->id = $data->id;
            
            if($company->delete()) {
                http_response_code(200);
                echo json_encode(array("message" => "Company deleted successfully."));
            } else {
                http_response_code(503);
                echo json_encode(array("message" => "Unable to delete company."));
            }
        } else {
            http_response_code(400);
            echo json_encode(array("message" => "Unable to delete company. Data is incomplete."));
        }
        break;
        
    default:
        http_response_code(405);
        echo json_encode(array("message" => "Method not allowed."));
        break;
}
?>
