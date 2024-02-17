<?php

class RegistrationController {

	private $db;

	private $database;

	private $isUsernameEnable;

	private $userType;

	private $userData;

	private $msgError;

	private $mobileExist = false;

	private $emailExist = false;

	private $userExist = false;

	public function __construct(){

		

	}

	public function setUserType($user){
		
		$this->userType = $user;
	}

	public function checkEmailExist($userType, $email){

		$this->database = new Connection();
    
    	$db = $this->database->openConnection();

    	$sql = "SELECT * FROM tbl_students WHERE email = '".$email."'";
                   
        $statement = $db->query($sql); 
        $result = $statement ->fetchAll();
        $data = $result[0];

        if(count($result) > 0 ){
            $this->$emailExist  = true;
        }else{
        	$this->$emailExist  = false;
        }

     //   $obj = $this->$atabase->closeConnection();



	}

	public function checkMobileExist($userType, $mobileno){

		$this->database = new Connection();
    
    	$db = $this->database->openConnection();

    	$sql = "SELECT * FROM tbl_students WHERE contact = '".$mobileno."'";
                   
        $statement = $db->query($sql); 
        $result = $statement ->fetchAll();
        $data = $result[0];

        if(count($result) > 0 ){
            $this->$mobileExist = true;
        }else{
        	$this->$mobileExist = false;
        }

       // $obj = $this->$database->closeConnection();



	}


	public function registerAccount($registerData){

		$this->database = new Connection();
    
    	$db = $this->database->openConnection();

    	$sql = "INSERT INTO students () ";
                   
        $statement = $db->query($sql); 
        $result = $statement ->fetchAll();
        $data = $result[0];

        if(count($result) > 0 ){
            $this->$mobileExist = true;
        }else{
        	$this->$mobileExist = false;
        }

        $obj = $this->$database->closeConnection();

	}


	public function getUserData(){

		return $this->$userData;
		
	}

	public function getUserId(){

		return $this->$userData['id'];
		
	}


	public function setError($messageErr, $errType){

		$error["label"] = $errType;
		$error["message"] = $messageErr;

		$this->msgError = $error;
		
	}

	public function getError(){

		return $this->msgError;
		
	}

	public function isUserExist(){

		return $this->userExist;
		
	}

	public function isEmailExist(){

		return $this->emailExist;
		
	}

	public function isMobileExist(){

		return $this->mobileExist;
		
	}


}

?>