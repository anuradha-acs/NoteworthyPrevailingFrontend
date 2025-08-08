<?php
class User {
    private $conn;
    private $table_name = "users";

    public $id;
    public $first_name;
    public $last_name;
    public $username;
    public $email;
    public $password;
    public $role;
    public $is_active;
    public $company_id;
    public $department_id;
    public $created_at;

    public function __construct($db) {
        $this->conn = $db;
    }

    public function login($email, $password) {
        $query = "SELECT id, first_name, last_name, username, email, role, is_active, company_id, department_id 
                 FROM " . $this->table_name . " 
                 WHERE email = ? AND is_active = 1";

        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(1, $email);
        $stmt->execute();

        if($stmt->rowCount() > 0) {
            $row = $stmt->fetch(PDO::FETCH_ASSOC);

            // Verify password
            $query = "SELECT password FROM " . $this->table_name . " WHERE email = ?";
            $stmt = $this->conn->prepare($query);
            $stmt->bindParam(1, $email);
            $stmt->execute();

            if($stmt->rowCount() > 0) {
                $password_row = $stmt->fetch(PDO::FETCH_ASSOC);
                if(password_verify($password, $password_row['password'])) {
                    return $row;
                }
            }
        }

        return false;
    }

    public function create() {
        $query = "INSERT INTO " . $this->table_name . " 
                 (first_name, last_name, username, email, password, role, is_active, company_id, department_id) 
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)";

        $stmt = $this->conn->prepare($query);

        return $stmt->execute([
            $this->first_name,
            $this->last_name,
            $this->username,
            $this->email,
            $this->password,
            $this->role,
            $this->is_active,
            $this->company_id,
            $this->department_id
        ]);
    }

    public function emailExists($email) {
        $query = "SELECT id FROM " . $this->table_name . " WHERE email = ?";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(1, $email);
        $stmt->execute();

        return $stmt->rowCount() > 0;
    }

    public function getAllUsers() {
        $query = "SELECT u.id, u.first_name, u.last_name, u.username, u.email, u.role, u.is_active, 
                        u.company_id, u.department_id, c.name as company_name, d.name as department_name
                 FROM " . $this->table_name . " u
                 LEFT JOIN companies c ON u.company_id = c.id
                 LEFT JOIN departments d ON u.department_id = d.id
                 ORDER BY u.created_at DESC";

        $stmt = $this->conn->prepare($query);
        $stmt->execute();

        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function updateRole($user_id, $role) {
        $query = "UPDATE " . $this->table_name . " SET role = ? WHERE id = ?";
        $stmt = $this->conn->prepare($query);
        return $stmt->execute([$role, $user_id]);
    }

    public function updateStatus($user_id, $is_active) {
        $query = "UPDATE " . $this->table_name . " SET is_active = ? WHERE id = ?";
        $stmt = $this->conn->prepare($query);
        return $stmt->execute([$is_active, $user_id]);
    }
}
?>