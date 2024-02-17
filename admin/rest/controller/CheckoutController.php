<?php

class CheckoutController {

	private $db;

	private $database;

	private $isUsernameEnable;

	private $userType;

	private $userData;

	private $checkoutError;

	private $userExist = false;

	private $bookingDetails = array();

	public function __construct(){

		$this->database = new Connection();
    
	}

	public function setUserType($user){
		
		$this->userType = $user;
	}


	public function performCheckout($booking){
		
		$db = $this->database->openConnection();
        $id = myQuery("booking", $booking, "insert_getlastid");

    	$sql = "SELECT * FROM booking WHERE id = '". $id ."'";
	    $statement = $db->query($sql); 
	    $result = $statement ->fetchAll();

	    if($result != null){
	    	return $result;
	    }else{
	    	this->setError("Result null", "NO RESULT");
	    }
	}
	


	public function getUserData(){

		return $this->userData;
		
	}

	public function getUserId(){

		return $this->userData['id'];
		
	}


	public function setError($messageErr, $errType){

		$error["label"] = $errType;
		$error["message"] = $messageErr;

		$this->checkoutError = $error;
		
	}

	public function getError(){

		return $this->checkoutError;
		
	}

	public function isUserExist(){

		return $this->userExist;
		
	}

}

?>