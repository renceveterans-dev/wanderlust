<?php

class LoginController {

	private $db;

	private $database;

	private $isUsernameEnable;

	private $userType;

	private $userData;

	private $loginError;

	private $userExist = false;

	public function __construct(){


	}

	public function setUserType($user){
		
		$this->userType = $user;
	}

	public function checkCredentials($username, $password){

		$this->database = new Connection();
    
    	$db = $this->database->openConnection();

    	$sql = "SELECT * FROM tbl_students WHERE stud_id = '".$username."' OR email = '".$username."'";
                   
        $statement = $db->query($sql); 
        $result = $statement ->fetchAll();
      

        if(count($result) > 0 ){
        	$data = $result[0];
            $this->checkPassword($data, $username, $password);
        }else{
        	$this->setLoginError("Incorrect username or email.", "email");
        }

        $obj = $this->database->closeConnection();

	}

	public function checkEmailExist($username, $password){

		$this->database = new Connection();
    
    	$db = $this->database->openConnection();

    	$sql = "SELECT * FROM tbl_students WHERE stud_id = '".$username."' OR email = '".$username."'";
                   
        $statement = $db->query($sql); 
        $result = $statement ->fetchAll();

        if(count($result) > 0 ){
        	$data = $result[0];

        	$this->userData = $data;

            $this->checkPassword($data, $username, $password);
        }else{
        	$this->setLoginError("Incorrect student ID or email.", "email");
        }

        $obj = $this->database->closeConnection();

	}

	public function checkPassword($data, $username, $password){

		/*echo "".$data['password'];
		echo "<br>";
		echo "".md5($password);
		echo "<br>";
		echo "Test: ".md5("IF15OKEG");*/

		if($data['password'] == md5($password)){
			$this->userExist = true;
			$this->userData = $data;
		}else{
			$this->setLoginError("Incorrect password.", "password");
		}
	}

	public function getUserData(){

		return $this->userData;
		
	}

	public function getUserId(){

		return $this->userData['id'];
		
	}


	public function setLoginError($messageErr, $errType){

		$error["label"] = $errType;
		$error["message"] = $messageErr;

		$this->loginError = $error;
		
	}

	public function getLoginError(){

		return $this->loginError;
		
	}

	public function isUserExist(){

		return $this->userExist;
		
	}

}

?>