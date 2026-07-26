<?php

    set_time_limit(0);
    ini_set('allow_url_fopen',1);
    ini_set('display_errors', 1);
    ini_set('display_startup_errors', 1);
    error_reporting(E_ALL);

    header('Content-Type: application/json');
    header('Access-Control-Allow-Origin:*');
    header('Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With');
    header('Access-Control-Allow-Methods: POST, GET, OPTIONS');

    include_once 'database/configuration.php';
    include_once 'database/connection.php';
    include_once 'utils/general_functions.php';
    include_once 'utils/myquery.php';

    //GET POST PARAMETERS
    $post_data = file_get_contents('php://input'); 
    $_POST = json_decode($post_data, true);
    $_REQUEST = json_decode($post_data, true);
   
    $password  = isset($_REQUEST['password']) ? trim($_REQUEST['password']) : "";
    $username = isset($_REQUEST['username']) ? trim($_REQUEST['username']) : '';
    $passcode = isset($_REQUEST['passcode']) ? trim($_REQUEST['passcode']) : '';
   
    $messageArr = array();
    $database = new Connection();
    $db = $database->openConnection();

    $sql = "SELECT * FROM user WHERE username = '".$username ."' OR email = '".$username ."'";

    $statement = $db->query($sql); 
    $result = $statement ->fetchAll();

    if(count($result) == 0 ){
        $messageArr['data'] = [];
        $messageArr['input_name'] = "username";
        $messageArr['error_msg'] = "Incorrect username.";
        echo safe_json_encode($messageArr);
        exit();
        return;
    }

    $sql = "SELECT * FROM user WHERE (username = '".$username ."' OR email = '".$username ."') AND password = '".$password ."'";

    $statement = $db->query($sql); 
    $result = $statement ->fetchAll();

    if(count($result) == 0 ){
        $messageArr['data'] = [];
        $messageArr['input_name'] = "password";
        $messageArr['error_msg'] = "Incorrect password.";
        echo safe_json_encode($messageArr);
        exit();
        return;
    }

    $data = array();
    $data = $result;
    $messageArr['data'] = $data;
    $messageArr['status'] = "success";
    $messageArr['message'] = "Logged in successfully.";
    echo safe_json_encode( $messageArr);
        
 

?>