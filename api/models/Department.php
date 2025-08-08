
<?php
class Department {
    private $conn;
    private $table_name = "departments";

    public $id;
    public $name;
    public $description;
    public $company_id;
    public $manager_id;
    public $is_active;
    public $created_at;

    public function __construct($db) {
        $this->conn = $db;
    }

    public function create() {
        $query = "INSERT INTO " . $this->table_name . " 
                  SET name=:name, description=:description, company_id=:company_id, manager_id=:manager_id";

        $stmt = $this->conn->prepare($query);

        $this->name = htmlspecialchars(strip_tags($this->name));
        $this->description = htmlspecialchars(strip_tags($this->description));

        $stmt->bindParam(':name', $this->name);
        $stmt->bindParam(':description', $this->description);
        $stmt->bindParam(':company_id', $this->company_id);
        $stmt->bindParam(':manager_id', $this->manager_id);

        return $stmt->execute();
    }

    public function read() {
        $query = "SELECT d.id, d.name, d.description, d.company_id, d.manager_id, d.is_active, d.created_at,
                         c.name as company_name, u.full_name as manager_name
                  FROM " . $this->table_name . " d
                  LEFT JOIN companies c ON d.company_id = c.id
                  LEFT JOIN users u ON d.manager_id = u.id
                  WHERE d.is_active = 1 
                  ORDER BY d.created_at DESC";

        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        return $stmt;
    }

    public function readByCompany() {
        $query = "SELECT d.id, d.name, d.description, d.company_id, d.manager_id, d.is_active, d.created_at,
                         c.name as company_name, u.full_name as manager_name
                  FROM " . $this->table_name . " d
                  LEFT JOIN companies c ON d.company_id = c.id
                  LEFT JOIN users u ON d.manager_id = u.id
                  WHERE d.company_id = :company_id AND d.is_active = 1 
                  ORDER BY d.created_at DESC";

        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':company_id', $this->company_id);
        $stmt->execute();
        return $stmt;
    }

    public function readOne() {
        $query = "SELECT d.id, d.name, d.description, d.company_id, d.manager_id, d.is_active, d.created_at,
                         c.name as company_name, u.full_name as manager_name
                  FROM " . $this->table_name . " d
                  LEFT JOIN companies c ON d.company_id = c.id
                  LEFT JOIN users u ON d.manager_id = u.id
                  WHERE d.id = :id";

        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':id', $this->id);
        $stmt->execute();

        $row = $stmt->fetch(PDO::FETCH_ASSOC);
        if($row) {
            $this->name = $row['name'];
            $this->description = $row['description'];
            $this->company_id = $row['company_id'];
            $this->manager_id = $row['manager_id'];
            $this->is_active = $row['is_active'];
            $this->created_at = $row['created_at'];
        }
        return $row;
    }

    public function update() {
        $query = "UPDATE " . $this->table_name . " 
                  SET name=:name, description=:description, company_id=:company_id, manager_id=:manager_id
                  WHERE id=:id";

        $stmt = $this->conn->prepare($query);

        $this->name = htmlspecialchars(strip_tags($this->name));
        $this->description = htmlspecialchars(strip_tags($this->description));

        $stmt->bindParam(':id', $this->id);
        $stmt->bindParam(':name', $this->name);
        $stmt->bindParam(':description', $this->description);
        $stmt->bindParam(':company_id', $this->company_id);
        $stmt->bindParam(':manager_id', $this->manager_id);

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
