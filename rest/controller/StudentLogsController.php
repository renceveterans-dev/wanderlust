<?php


class StudentLogsController {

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

	public function getAllLogs(){

		$this->database = new Connection();

    	$db = $this->database->openConnection();

    	$sql = "SELECT sl.*, s.* FROM tbl_timesheet AS sl LEFT JOIN tbl_students AS s  ON  sl.studentId = s.id WHERE s.id = ".$this->userId." ORDER BY sl.timesheetId DESC";
                   
        $statement = $db->query($sql);

        $result = $statement ->fetchAll();

        $db = $this->database->closeConnection();

        return  $result;

	}

}

?>