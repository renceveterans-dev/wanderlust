<?php
    set_time_limit(0);
    ini_set('allow_url_fopen',1);
    ini_set('display_errors',1);

    header('Content-Type: application/json');
    header('Access-Control-Allow-Origin:*');
    header("Access-Control-Allow-Headers: Content-Type");
    header("Access-Control-Allow-Methods: GET, POST, OPTIONS");

    date_default_timezone_set("Asia/Manila");

    include_once 'database/configuration.php';
    include_once 'database/connection.php';
    include_once 'utils/general_functions.php';
    include_once 'utils/myquery.php';

    //GET POST PARAMETERS

    $title  = isset($_REQUEST["title"]) ? trim($_REQUEST["title"]) : 'test title';
    $description = isset($_REQUEST["description"]) ? trim($_REQUEST["description"]) : 'test Desc';
    $label = isset($_REQUEST["label"]) ? trim($_REQUEST["label"]) : 'test Desc';
    $categoryId = isset($_REQUEST["categoryId"]) ? trim($_REQUEST["categoryId"]) : 1;

    $messageArr = array();
    $database = new Connection();
    $db = $database->openConnection();


    $data['title'] = $title;
    $data['description'] = $description;
    $data['label'] = $label;
    $data['categoryId'] = $categoryId;
    $data['created'] = @date("Y-m-d H:i:s");
    $data['modified'] = @date("Y-m-d H:i:s");


    $myQuery = new MyQuery();
    $myQuery->prepare();

    $myQuery->executeQuery("tour_inclusion", $data, MyQuery::INSERT);

    $sql = "SELECT * FROM tour_inclusion WHERE id > 0";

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