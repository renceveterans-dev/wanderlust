<?php
    set_time_limit(0);
    ini_set('allow_url_fopen',1);
    ini_set('display_errors',1);
    header('Content-Type: multipart/form-data; charset=UTF-8');
    header('Access-Control-Allow-Origin:*');
    date_default_timezone_set("Asia/Manila");

    include_once 'database/configuration.php';
    include_once 'database/connection.php';
    include_once 'utils/general_functions.php';
    include_once 'utils/myquery.php';

    $messageArr = array();
    $database = new Connection();
    $db = $database->openConnection();

    $id = isset($_REQUEST["id"]) ? trim($_REQUEST["id"]) : 1;

    $sql = "SELECT * FROM tour_package WHERE id = ".$id ." AND deleted = 0";

    $statement = $db->query($sql); 
    $result = $statement ->fetchAll();

    if(count($result) == 0 ){
        echo "0 No Results";
        return;
    }

    $data = $result;
    $messageArr['data'] = $data[0];
    echo safe_json_encode( $messageArr);
        
 

?>