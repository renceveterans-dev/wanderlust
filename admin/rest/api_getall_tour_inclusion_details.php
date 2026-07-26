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

    $messageArr = array();

    try {

        $database = new Connection();
        $db = $database->openConnection();

        $page = isset($_GET['page']) ? (int) $_GET['page'] : 1;
        $limit = isset($_GET['limit']) ? (int) $_GET['limit'] : 10;

        if ($page < 1) {
            $page = 1;
        }

        if ($limit < 1) {
            $limit = 10;
        }

        $offset = ($page - 1) * $limit;

        // Count total records
        $countSql = "SELECT COUNT(*) as total
                    FROM tour_inclusionDetails as td
                    LEFT JOIN tour_inclusion as ti ON td.tourInclusionId = ti.id
                    LEFT JOIN place_attraction as pa ON td.tourAttractionId = pa.id
                    LEFT JOIN tour_category as tc ON td.tourCategoryId = tc.id";

        $countStatement = $db->prepare($countSql);
        $countStatement->execute();

        $totalRows = $countStatement->fetch(PDO::FETCH_ASSOC)['total'];
        $totalPages = ceil($totalRows / $limit);

        // Get paginated data
        $sql = "SELECT 
                    td.id, 
                    ti.id as tourInclusionId, 
                    ti.title, 
                    ti.description, 
                    ti.label, 
                    pa.id as attractionId, 
                    pa.title as attractionName, 
                    tc.id as tourCategoryId,  
                    tc.title as tourCategoryName, 
                    td.isGeneral, 
                    ti.orderBy, 
                    ti.created, 
                    ti.deleted 
                FROM tour_inclusionDetails as td 
                LEFT JOIN tour_inclusion as ti ON td.tourInclusionId = ti.id 
                LEFT JOIN place_attraction as pa ON td.tourAttractionId = pa.id 
                LEFT JOIN tour_category as tc ON td.tourCategoryId = tc.id 
                ORDER BY ti.orderBy ASC
                LIMIT :limit OFFSET :offset";

        $statement = $db->prepare($sql);
        $statement->bindValue(':limit', $limit, PDO::PARAM_INT);
        $statement->bindValue(':offset', $offset, PDO::PARAM_INT);
        $statement->execute();

        $result = $statement->fetchAll(PDO::FETCH_ASSOC);

        $messageArr['success'] = true;
        $messageArr['data'] = $result;
        $messageArr['pagination'] = array(
            'current_page' => $page,
            'limit' => $limit,
            'total_rows' => (int) $totalRows,
            'total_pages' => (int) $totalPages
        );

        echo safe_json_encode($messageArr);

    } catch (Exception $e) {

        echo json_encode(array(
            'success' => false,
            'message' => $e->getMessage()
        ));

    }
?>