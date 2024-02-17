<?php
ini_set('max_execution_time', 600);


class ReportController {

	private $db;

	private $database;

	private $isUsernameEnable;

	private $userType;

	private $userData;

	private $timesheetId;

	public function __construct(){

	}

	public function setUserId($userid){

		$this->userId = $userid;

	}

	public function setUserType($user){
		
		$this->userType = $user;
	}

	public function setTimesheetId($id){
		
		$this->timesheetId = $id;
	}

	public function updateReport($message){

		$this->database = new Connection();
    
    	$db = $this->database->openConnection();

    	$sql = "UPDATE tbl_timesheet SET reports = '".$message."' WHERE timesheetId = ".$this->timesheetId."";
                   
 		$statement = $db -> prepare($sql);
                
        $result = $statement -> execute();



	}

	public function getError(){

		return $this->errorData;
		
	}

}

?>