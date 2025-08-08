
<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET");
header("Access-Control-Max-Age: 3600");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

session_start();

if(isset($_SESSION['user_id'])) {
    http_response_code(200);
    echo json_encode(array(
        "valid" => true,
        "user" => array(
            "id" => $_SESSION['user_id'],
            "username" => $_SESSION['username'],
            "role" => $_SESSION['role'],
            "company_id" => $_SESSION['company_id'],
            "department_id" => $_SESSION['department_id']
        )
    ));
} else {
    http_response_code(401);
    echo json_encode(array("valid" => false, "message" => "No active session."));
}
?>
