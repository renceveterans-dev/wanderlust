<?php
    ini_set('allow_url_fopen',1);
    ini_set('display_errors',1);
    header('Content-Type: application/json');
    date_default_timezone_set("Asia/Manila");


    include_once 'database/connection.php';

  
    //renceveterans.dev 03-11-23
    $messageArr = array();
    $database = new Connection();
    $db = $database->openConnection();

    $sql = "SELECT * FROM booking b ";

    $statement = $db->query($sql); 
    $result = $statement ->fetchAll();
      

    if(count($result) > 0 ){
        $data = $result;
        $messageArr = $data;
        echo json_encode($messageArr);
    }else{
        
    }


?>