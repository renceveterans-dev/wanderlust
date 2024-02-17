<?php


class StudentController {

	private $db;

	private $database;

	private $userId;

	private $currentTime;

	private $currentStatus;

	private $recentStatus;

	public function __construct(){
	
	}

	public function setUserId($userid){

		$this->userId = $userid;

	}

	public function getUserId($userid){

		return $this->userId;

	}

	public function getCurrentTime(){
		return @date("H:i:s"); 
	}

	public function getUserData(){


		$this->database = new Connection();
    
    	$db = $this->database->openConnection();

    	 $sql = "SELECT * FROM tbl_students JOIN tbl_timesheet ON tbl_students.id = tbl_timesheet.studentId WHERE tbl_students.id = '".$this->userId."' ORDER BY tbl_timesheet.dDatetime DESC LIMIT 1";

    	//$sql = "SELECT * FROM tbl_students WHERE id = '".$this->userId."'";

    	
                              
        $statement = $db->query($sql);

        $result = $statement ->fetchAll();

        if(count( $result) <= 0){

	    	$sql = "SELECT * FROM tbl_students WHERE id = '".$this->userId."'";
	                              
	        $statement = $db->query($sql);

	        $result = $statement ->fetchAll();

	        $result[0]['eStatus'] = "TIME OUT";

	        $result[0]['dDatetime'] = @date("Y-m-d"). " 00:00:00";
        }

        $db = $this->database->closeConnection();

        return $result[0];

	}

	public function updateUserProfile($firstName, $lastname, $email, $mobileNumber){

		$this->database = new Connection();
    

    	$db = $this->database->openConnection();

    	$sql = "UPDATE tbl_students SET fname = '".$firstName."', lname = '".$lastname."', email = '".$email."', contact = '".$mobileNumber."' WHERE id = '".$this->userId."'";
                   
        $statement = $db -> prepare($sql);
                
        $result = $statement -> execute();

   }

   public function updateUserLocation($address, $latitude, $longitude){

   		$this->database = new Connection();
    
                                                     
    	$db = $this->database->openConnection();

    	$sql = "UPDATE tbl_students SET latitude = '".$latitude."', longitude = '".$longitude."', location = '".$address."' WHERE id = '".$this->userId."'";
                   
        $statement = $db -> prepare($sql);
                
        $result = $statement -> execute();

   }

}

?>