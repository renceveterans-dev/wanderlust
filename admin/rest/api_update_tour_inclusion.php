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

    include_once 'database/configuration.php';
    include_once 'database/connection.php';
    include_once 'utils/general_functions.php';
    include_once 'utils/myquery.php';

    //GET POST PARAMETERS

    $id = isset($_REQUEST["id"]) ? trim($_REQUEST["id"]) : 1;
    $title  = isset($_REQUEST["title"]) ? trim($_REQUEST["title"]) : 'test title';
    $description = isset($_REQUEST["description"]) ? trim($_REQUEST["description"]) : 'test Desc';
    $label = isset($_REQUEST["label"]) ? trim($_REQUEST["label"]) : 'test Desc';
    $tourCategoryId = isset($_REQUEST["tourCategoryId"]) ? trim($_REQUEST["tourCategoryId"]) : 1;
  
    $messageArr = array();
    $database = new Connection();
    $db = $database->openConnection();

    $data['title'] = $title;
    $data['description'] = $description;
    $data['label'] = $label;
    $data['tourCategoryId'] = $tourCategoryId;
    $data['modifiedBy'] = 1;
    $data['modified'] = @date("Y-m-d H:i:s");
    
    $where['id'] = $id;

    $myQuery = new MyQuery();
    $myQuery->prepare();

    $myQuery->executeQuery("tour_inclusion", $data, MyQuery::UPDATE_V2, $where);


    $sql = "SELECT * FROM tour_inclusion WHERE id >0";

    $statement = $db->query($sql); 
    $result = $statement ->fetchAll();

    if(count($result) == 0 ){
        echo "0 No Results";
        return;
    }

    $data = $result;
    $messageArr['data'] = $data;
    echo safe_json_encode( $messageArr);
        
 

?>