<?php

ini_set('max_execution_time', 600);
class TimeClockController {

	private $db;

	private $database;

	private $userId;

	private $currentTime;

	private $currentStatus;

	private $recentStatus;

	private $latitude;

	private $longitude;

	private $location;

	private $reports;

	public function __construct(){

	}

	public function setUserId($userid){

		$this->userId = $userid;

	}

	public function seTtimezone($timezone){

		date_default_timezone_set($timezone);

	}

	public function getCurrentDateTime(){
		return @date("Y-m-d H:i:s"); 
	}


	public function getCurrentTime(){
		return @date("H:i:s"); 
	}

	public function timeIn($trackId, $reports, $address, $latitude, $longitude){

		$currentDateTime = $this->getCurrentDateTime();

		$this->database = new Connection();
    
    	$db = $this->database->openConnection();

    	$sql = "UPDATE tbl_students SET islogin = 'Yes', updated_at = '".$currentDateTime."' WHERE id = '".$this->userId."' ";
                   
        $statement = $db -> prepare($sql);
                
        $result = $statement -> execute();

        $this->generateLogs('Time In', $trackId, $reports, $address, $latitude, $longitude);

        $obj = $this->database->closeConnection();

	}

	public function timeOut($trackId, $reports, $address, $latitude, $longitude){

		$currentDateTime = $this->getCurrentDateTime();

		$this->database = new Connection();

    	$db = $this->database->openConnection();

    	$sql = "UPDATE tbl_students SET islogin = 'No', updated_at = '".$currentDateTime."' WHERE id = '".$this->userId."'";
                   
        $statement = $db -> prepare($sql);
                
        $result = $statement -> execute();

        $this->generateLogs('Time Out',$trackId, $reports, $address, $latitude, $longitude);

        $obj = $this->database->closeConnection();

	}



	public function generateLogs($status,$trackId, $reports, $address, $latitude, $longitude){

		$currentDate = date("Y-m-d H:i:s");

		$this->database = new Connection();

		$db = $this->database->openConnection();

		$timein = null;

		$timeout = null;

		if($status == "Time In"){
			$timein = $currentDate;
			$this->generateTimeInLogs($this->userId, $trackId);
		}else{
			$timeout = $currentDate;
			$this->generateTimeOutLogs($this->userId, $trackId);
			$this->generateReportLogs($this->userId, $trackId, $reports);
		}

		$sql = "INSERT INTO tbl_timesheet (trackId, studentId, eStatus, timein, timeout, reports, latitude, longitude, location, dDatetime) VALUES ('".$trackId."', 
		".$this->userId.", '".$status."', '".$timein."', '".$timeout."', '".$reports."', '".$latitude."', '".$longitude."', 
		'".$address."', '".$currentDate."')";

		$statement = $db -> prepare($sql);
                
        $result1 = $statement -> execute();

        $db = $this->database->closeConnection();


       

	}


	public function generateTimeOutLogs($studentId, $trackId){

		$this->database = new Connection();

		$db = $this->database->openConnection();

		$currentDate = date("Y-m-d H:i:s");

		$dateToday = date("Y-m-d");

		$sql = "INSERT INTO `tbl_students_timeout` (`trackId`, `student_id`, `timeout`, `datetoday`) VALUES ('".$trackId."', ".$studentId.", '".$currentDate."', '".$dateToday."')";

		$statement = $db -> prepare($sql);
                
        $result1 = $statement -> execute();

        $db = $this->database->closeConnection();

	}

	public function generateTimeInLogs($studentId, $trackId){

		//echo "$studentId : ".$studentId;

		$this->database = new Connection();

		$db = $this->database->openConnection();

		$currentDate = date("Y-m-d H:i:s");

		$dateToday = date("Y-m-d");

		$sql = "INSERT INTO `tbl_students_timein` (`trackId`, `student_id`, `timein`, `datetoday`) VALUES ('".$trackId."', ".$studentId.", '".$currentDate."', '".$dateToday."')";

		$statement = $db -> prepare($sql);
                
        $result1 = $statement -> execute();

        $db = $this->database->closeConnection();

	}


	public function generateReportLogs($studentId, $trackId, $content){


		$this->database = new Connection();

		$db = $this->database->openConnection();

		$currentDate = date("Y-m-d H:i:s");

		$sql = "INSERT INTO `tbl_students_report` (`trackId`, `student_id`, `datereport`, `content`) VALUES ('".$trackId."', ".$studentId.", '".$currentDate."', '".$content."')";

		$statement = $db -> prepare($sql);
                
        $result1 = $statement -> execute();

        $db = $this->database->closeConnection();

	}


	public function getUserData(){

		$this->database = new Connection();


		$db = $this->database->openConnection();
		
		$sql = "SELECT s.*, sl.* FROM tbl_timesheet AS sl LEFT JOIN tbl_students AS s  ON  sl.studentId = s.id WHERE s.id = '".$this->userId."' ORDER BY sl.dDatetime DESC";                   

       	$statement = $db->query($sql);

        $data = $statement ->fetchAll();

        $db = $this->database->closeConnection();

        return $data;

	}


	public function isTimeIn(){

        $result = $this->getUserData();

        return $result[0]['islogin'] == 'Yes' ? true : false;

	}

	public function isWithin5MinutesInterval(){

		date_default_timezone_set("Asia/Manila");

		$result = $this->getUserData();

		// Creating DateTime objects
		$dateTimeObject1 = date_create($result[0]["dDatetime"]); 
		$dateTimeObject2 = date_create(@date("Y-m-d H:i:s")); 
		  
		// Calculating the difference between DateTime objects
		$interval = date_diff($dateTimeObject1, $dateTimeObject2); 
		  
		$minutes = $interval->days * 24 * 60;
		$minutes += $interval->h * 60;
		$minutes += $interval->i;

		if($minutes > 0){
			return true;
		}else{
			return false;
		}
	}

	public function getRandom($length){
        
        $token = "";
        $codeAlphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        // $codeAlphabet.= "abcdefghijklmnopqrstuvwxyz";
        $codeAlphabet .= "0123456789";
        $max = strlen($codeAlphabet); // edited
        
        for ($i=0; $i < $length; $i++) {
         $token .= $codeAlphabet[random_int(0, $max-1)];
        }
        
        return $token;
        
    }

}

?>