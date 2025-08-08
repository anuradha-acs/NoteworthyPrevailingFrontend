
<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

http_response_code(200);
echo json_encode(array(
    "message" => "Leave Management System API",
    "version" => "1.0.0",
    "endpoints" => array(
        "authentication" => array(
            "POST /api/auth/login" => "User login",
            "POST /api/auth/logout" => "User logout",
            "GET /api/auth/check" => "Check session status"
        ),
        "users" => array(
            "GET /api/users" => "Get all users",
            "GET /api/users?id={id}" => "Get user by ID",
            "POST /api/users" => "Create new user",
            "PUT /api/users" => "Update user",
            "DELETE /api/users" => "Delete user"
        ),
        "companies" => array(
            "GET /api/companies" => "Get all companies",
            "GET /api/companies?id={id}" => "Get company by ID",
            "POST /api/companies" => "Create new company",
            "PUT /api/companies" => "Update company",
            "DELETE /api/companies" => "Delete company"
        ),
        "departments" => array(
            "GET /api/departments" => "Get all departments",
            "GET /api/departments?company_id={id}" => "Get departments by company",
            "GET /api/departments?id={id}" => "Get department by ID",
            "POST /api/departments" => "Create new department",
            "PUT /api/departments" => "Update department",
            "DELETE /api/departments" => "Delete department"
        ),
        "leave_types" => array(
            "GET /api/leave-types" => "Get all leave types",
            "GET /api/leave-types?id={id}" => "Get leave type by ID",
            "POST /api/leave-types" => "Create new leave type",
            "PUT /api/leave-types" => "Update leave type",
            "DELETE /api/leave-types" => "Delete leave type"
        ),
        "leave_requests" => array(
            "GET /api/leave-requests" => "Get all leave requests",
            "GET /api/leave-requests?user_id={id}" => "Get leave requests by user",
            "GET /api/leave-requests?department_id={id}" => "Get leave requests by department",
            "GET /api/leave-requests?id={id}" => "Get leave request by ID",
            "POST /api/leave-requests" => "Create new leave request",
            "PUT /api/leave-requests" => "Update leave request or status",
            "DELETE /api/leave-requests" => "Delete leave request"
        )
    ),
    "status" => "Active"
));
?>
