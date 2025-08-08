
<?php
class LeaveRequest {
    private $conn;
    private $table_name = "leave_requests";

    public $id;
    public $user_id;
    public $leave_type_id;
    public $start_date;
    public $end_date;
    public $days_requested;
    public $reason;
    public $status;
    public $approved_by;
    public $approved_date;
    public $remarks;
    public $created_at;
    public $updated_at;

    public function __construct($db) {
        $this->conn = $db;
    }

    public function create() {
        $query = "INSERT INTO " . $this->table_name . " 
                  SET user_id=:user_id, leave_type_id=:leave_type_id, start_date=:start_date, 
                      end_date=:end_date, days_requested=:days_requested, reason=:reason";

        $stmt = $this->conn->prepare($query);

        $this->reason = htmlspecialchars(strip_tags($this->reason));

        $stmt->bindParam(':user_id', $this->user_id);
        $stmt->bindParam(':leave_type_id', $this->leave_type_id);
        $stmt->bindParam(':start_date', $this->start_date);
        $stmt->bindParam(':end_date', $this->end_date);
        $stmt->bindParam(':days_requested', $this->days_requested);
        $stmt->bindParam(':reason', $this->reason);

        return $stmt->execute();
    }

    public function read() {
        $query = "SELECT lr.id, lr.user_id, lr.leave_type_id, lr.start_date, lr.end_date, 
                         lr.days_requested, lr.reason, lr.status, lr.approved_by, lr.approved_date, 
                         lr.remarks, lr.created_at, lr.updated_at,
                         u.full_name as employee_name, u.username as employee_username,
                         lt.name as leave_type_name, lt.days_allowed,
                         ab.full_name as approved_by_name,
                         c.name as company_name, d.name as department_name
                  FROM " . $this->table_name . " lr
                  LEFT JOIN users u ON lr.user_id = u.id
                  LEFT JOIN leave_types lt ON lr.leave_type_id = lt.id
                  LEFT JOIN users ab ON lr.approved_by = ab.id
                  LEFT JOIN companies c ON u.company_id = c.id
                  LEFT JOIN departments d ON u.department_id = d.id
                  ORDER BY lr.created_at DESC";

        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        return $stmt;
    }

    public function readByUser() {
        $query = "SELECT lr.id, lr.user_id, lr.leave_type_id, lr.start_date, lr.end_date, 
                         lr.days_requested, lr.reason, lr.status, lr.approved_by, lr.approved_date, 
                         lr.remarks, lr.created_at, lr.updated_at,
                         u.full_name as employee_name, u.username as employee_username,
                         lt.name as leave_type_name, lt.days_allowed,
                         ab.full_name as approved_by_name
                  FROM " . $this->table_name . " lr
                  LEFT JOIN users u ON lr.user_id = u.id
                  LEFT JOIN leave_types lt ON lr.leave_type_id = lt.id
                  LEFT JOIN users ab ON lr.approved_by = ab.id
                  WHERE lr.user_id = :user_id
                  ORDER BY lr.created_at DESC";

        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':user_id', $this->user_id);
        $stmt->execute();
        return $stmt;
    }

    public function readByDepartment() {
        $query = "SELECT lr.id, lr.user_id, lr.leave_type_id, lr.start_date, lr.end_date, 
                         lr.days_requested, lr.reason, lr.status, lr.approved_by, lr.approved_date, 
                         lr.remarks, lr.created_at, lr.updated_at,
                         u.full_name as employee_name, u.username as employee_username,
                         lt.name as leave_type_name, lt.days_allowed,
                         ab.full_name as approved_by_name,
                         c.name as company_name, d.name as department_name
                  FROM " . $this->table_name . " lr
                  LEFT JOIN users u ON lr.user_id = u.id
                  LEFT JOIN leave_types lt ON lr.leave_type_id = lt.id
                  LEFT JOIN users ab ON lr.approved_by = ab.id
                  LEFT JOIN companies c ON u.company_id = c.id
                  LEFT JOIN departments d ON u.department_id = d.id
                  WHERE u.department_id = :department_id
                  ORDER BY lr.created_at DESC";

        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':department_id', $this->department_id);
        $stmt->execute();
        return $stmt;
    }

    public function readOne() {
        $query = "SELECT lr.id, lr.user_id, lr.leave_type_id, lr.start_date, lr.end_date, 
                         lr.days_requested, lr.reason, lr.status, lr.approved_by, lr.approved_date, 
                         lr.remarks, lr.created_at, lr.updated_at,
                         u.full_name as employee_name, u.username as employee_username,
                         lt.name as leave_type_name, lt.days_allowed,
                         ab.full_name as approved_by_name
                  FROM " . $this->table_name . " lr
                  LEFT JOIN users u ON lr.user_id = u.id
                  LEFT JOIN leave_types lt ON lr.leave_type_id = lt.id
                  LEFT JOIN users ab ON lr.approved_by = ab.id
                  WHERE lr.id = :id";

        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':id', $this->id);
        $stmt->execute();

        $row = $stmt->fetch(PDO::FETCH_ASSOC);
        if($row) {
            $this->user_id = $row['user_id'];
            $this->leave_type_id = $row['leave_type_id'];
            $this->start_date = $row['start_date'];
            $this->end_date = $row['end_date'];
            $this->days_requested = $row['days_requested'];
            $this->reason = $row['reason'];
            $this->status = $row['status'];
            $this->approved_by = $row['approved_by'];
            $this->approved_date = $row['approved_date'];
            $this->remarks = $row['remarks'];
            $this->created_at = $row['created_at'];
            $this->updated_at = $row['updated_at'];
        }
        return $row;
    }

    public function update() {
        $query = "UPDATE " . $this->table_name . " 
                  SET start_date=:start_date, end_date=:end_date, days_requested=:days_requested, 
                      reason=:reason, updated_at=CURRENT_TIMESTAMP
                  WHERE id=:id";

        $stmt = $this->conn->prepare($query);

        $this->reason = htmlspecialchars(strip_tags($this->reason));

        $stmt->bindParam(':id', $this->id);
        $stmt->bindParam(':start_date', $this->start_date);
        $stmt->bindParam(':end_date', $this->end_date);
        $stmt->bindParam(':days_requested', $this->days_requested);
        $stmt->bindParam(':reason', $this->reason);

        return $stmt->execute();
    }

    public function updateStatus() {
        $query = "UPDATE " . $this->table_name . " 
                  SET status=:status, approved_by=:approved_by, approved_date=CURRENT_TIMESTAMP, 
                      remarks=:remarks, updated_at=CURRENT_TIMESTAMP
                  WHERE id=:id";

        $stmt = $this->conn->prepare($query);

        $this->remarks = htmlspecialchars(strip_tags($this->remarks));

        $stmt->bindParam(':id', $this->id);
        $stmt->bindParam(':status', $this->status);
        $stmt->bindParam(':approved_by', $this->approved_by);
        $stmt->bindParam(':remarks', $this->remarks);

        return $stmt->execute();
    }

    public function delete() {
        $query = "DELETE FROM " . $this->table_name . " WHERE id = :id";
        
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':id', $this->id);
        
        return $stmt->execute();
    }
}
?>
