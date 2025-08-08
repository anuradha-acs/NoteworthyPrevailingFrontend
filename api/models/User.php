
<?php
class User {
    private $conn;
    private $table_name = "users";

    public $id;
    public $username;
    public $email;
    public $password;
    public $full_name;
    public $role;
    public $company_id;
    public $department_id;
    public $phone;
    public $address;
    public $hire_date;
    public $is_active;
    public $created_at;

    public function __construct($db) {
        $this->conn = $db;
    }

    public function login() {
        $query = "SELECT id, username, email, password, full_name, role, company_id, department_id, phone, address, hire_date, is_active 
                  FROM " . $this->table_name . " 
                  WHERE (username = :username OR email = :username) AND is_active = 1";
        
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':username', $this->username);
        $stmt->execute();
        
        return $stmt;
    }

    public function create() {
        $query = "INSERT INTO " . $this->table_name . " 
                  SET username=:username, email=:email, password=:password, full_name=:full_name, 
                      role=:role, company_id=:company_id, department_id=:department_id, 
                      phone=:phone, address=:address, hire_date=:hire_date";

        $stmt = $this->conn->prepare($query);

        $this->username = htmlspecialchars(strip_tags($this->username));
        $this->email = htmlspecialchars(strip_tags($this->email));
        $this->password = password_hash($this->password, PASSWORD_DEFAULT);
        $this->full_name = htmlspecialchars(strip_tags($this->full_name));
        $this->role = htmlspecialchars(strip_tags($this->role));

        $stmt->bindParam(':username', $this->username);
        $stmt->bindParam(':email', $this->email);
        $stmt->bindParam(':password', $this->password);
        $stmt->bindParam(':full_name', $this->full_name);
        $stmt->bindParam(':role', $this->role);
        $stmt->bindParam(':company_id', $this->company_id);
        $stmt->bindParam(':department_id', $this->department_id);
        $stmt->bindParam(':phone', $this->phone);
        $stmt->bindParam(':address', $this->address);
        $stmt->bindParam(':hire_date', $this->hire_date);

        return $stmt->execute();
    }

    public function read() {
        $query = "SELECT u.id, u.username, u.email, u.full_name, u.role, u.company_id, u.department_id, 
                         u.phone, u.address, u.hire_date, u.is_active, u.created_at,
                         c.name as company_name, d.name as department_name
                  FROM " . $this->table_name . " u
                  LEFT JOIN companies c ON u.company_id = c.id
                  LEFT JOIN departments d ON u.department_id = d.id
                  ORDER BY u.created_at DESC";

        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        return $stmt;
    }

    public function readOne() {
        $query = "SELECT u.id, u.username, u.email, u.full_name, u.role, u.company_id, u.department_id, 
                         u.phone, u.address, u.hire_date, u.is_active, u.created_at,
                         c.name as company_name, d.name as department_name
                  FROM " . $this->table_name . " u
                  LEFT JOIN companies c ON u.company_id = c.id
                  LEFT JOIN departments d ON u.department_id = d.id
                  WHERE u.id = :id";

        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':id', $this->id);
        $stmt->execute();

        $row = $stmt->fetch(PDO::FETCH_ASSOC);
        if($row) {
            $this->username = $row['username'];
            $this->email = $row['email'];
            $this->full_name = $row['full_name'];
            $this->role = $row['role'];
            $this->company_id = $row['company_id'];
            $this->department_id = $row['department_id'];
            $this->phone = $row['phone'];
            $this->address = $row['address'];
            $this->hire_date = $row['hire_date'];
            $this->is_active = $row['is_active'];
            $this->created_at = $row['created_at'];
        }
        return $row;
    }

    public function update() {
        $query = "UPDATE " . $this->table_name . " 
                  SET username=:username, email=:email, full_name=:full_name, role=:role, 
                      company_id=:company_id, department_id=:department_id, phone=:phone, 
                      address=:address, hire_date=:hire_date, is_active=:is_active
                  WHERE id=:id";

        $stmt = $this->conn->prepare($query);

        $this->username = htmlspecialchars(strip_tags($this->username));
        $this->email = htmlspecialchars(strip_tags($this->email));
        $this->full_name = htmlspecialchars(strip_tags($this->full_name));

        $stmt->bindParam(':id', $this->id);
        $stmt->bindParam(':username', $this->username);
        $stmt->bindParam(':email', $this->email);
        $stmt->bindParam(':full_name', $this->full_name);
        $stmt->bindParam(':role', $this->role);
        $stmt->bindParam(':company_id', $this->company_id);
        $stmt->bindParam(':department_id', $this->department_id);
        $stmt->bindParam(':phone', $this->phone);
        $stmt->bindParam(':address', $this->address);
        $stmt->bindParam(':hire_date', $this->hire_date);
        $stmt->bindParam(':is_active', $this->is_active);

        return $stmt->execute();
    }

    public function delete() {
        $query = "UPDATE " . $this->table_name . " SET is_active = 0 WHERE id = :id";
        
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':id', $this->id);
        
        return $stmt->execute();
    }
}
?>
