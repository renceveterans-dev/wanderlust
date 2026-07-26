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

    date_default_timezone_set("Asia/Manila");


    include_once 'database/connection.php';

  
    //renceveterans.dev 03-11-23
    $messageArr = array();
    $database = new Connection();
    $db = $database->openConnection();

    $sql = "SELECT * FROM trip_package t LEFT JOIN rates r ON t.id = r.trip_package_id WHERE t.status = 'Active' AND deleted = 0";

    $statement = $db->query($sql); 
    $result = $statement ->fetchAll();
      

    if(count($result) > 0 ){
        $data = $result;
        $messageArr = $data;
        echo json_encode($messageArr);
    }else{
        
    }


?>