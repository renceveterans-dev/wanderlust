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
        $search = isset($_GET['search']) ? trim($_GET['search']) : '';

        if ($page < 1) {
            $page = 1;
        }

        if ($limit < 1) {
            $limit = 10;
        }

        $offset = ($page - 1) * $limit;

        $whereSql = "WHERE id > 0 AND deleted = 0";
        $params = array();

        if ($search !== '') {
            $whereSql .= " AND (
                CAST(id AS CHAR) LIKE :search
                id LIKE :search OR
                guestName LIKE :search OR
                guestEmail LIKE :search OR
                title LIKE :search 
            )";

            $params[':search'] = '%' . $search . '%';
        }

        $countSql = "SELECT COUNT(*) as total 
                    FROM tour_quotation 
                    $whereSql";

        $countStatement = $db->prepare($countSql);

        foreach ($params as $key => $value) {
            $countStatement->bindValue($key, $value, PDO::PARAM_STR);
        }

        $countStatement->execute();
        $totalRows = $countStatement->fetch(PDO::FETCH_ASSOC)['total'];

        $totalPages = ceil($totalRows / $limit);

        $sql = "SELECT * 
                FROM tour_quotation 
                $whereSql
                ORDER BY id DESC 
                LIMIT :limit OFFSET :offset";

        $statement = $db->prepare($sql);

        foreach ($params as $key => $value) {
            $statement->bindValue($key, $value, PDO::PARAM_STR);
        }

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
            'total_pages' => (int) $totalPages,
            'search' => $search
        );

        echo safe_json_encode($messageArr);

    } catch (Exception $e) {

        echo json_encode(array(
            'success' => false,
            'message' => $e->getMessage()
        ));

    }
    

?>