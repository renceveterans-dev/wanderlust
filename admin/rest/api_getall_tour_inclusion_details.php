<?php

    set_time_limit(0);
    ini_set('allow_url_fopen', 1);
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

        // Check if full unpaginated results are requested
        $fetchAll = isset($_GET['all']) && filter_var($_GET['all'], FILTER_VALIDATE_BOOLEAN);

        $page = isset($_GET['page']) ? (int) $_GET['page'] : 1;
        $limit = isset($_GET['limit']) ? (int) $_GET['limit'] : 10;

        if ($limit === -1) {
            $fetchAll = true;
        }

        if ($page < 1) {
            $page = 1;
        }

        if ($limit < 1 && !$fetchAll) {
            $limit = 10;
        }

        // Build WHERE dynamic clause for tourCategoryId
        $whereConditions = array();
        $params = array();

        if (isset($_GET['tourCategoryId']) && trim($_GET['tourCategoryId']) !== '') {
            // Explode by comma, remove extra whitespace, and map as integers for safety
            $rawIds = explode(',', $_GET['tourCategoryId']);
            $categoryIds = array_map('intval', array_filter(array_map('trim', $rawIds), 'strlen'));

            if (!empty($categoryIds)) {
                // Dynamically create placeholders (:cat_0, :cat_1, ...)
                $placeholders = array();
                foreach ($categoryIds as $index => $id) {
                    $key = ":cat_" . $index;
                    $placeholders[] = $key;
                    $params[$key] = $id;
                }
                $whereConditions[] = "td.tourCategoryId IN (" . implode(', ', $placeholders) . ")";
            }
        }

        $whereClause = "";
        if (!empty($whereConditions)) {
            $whereClause = " WHERE " . implode(" AND ", $whereConditions);
        }

        // Count total records with filter applied
        $countSql = "SELECT COUNT(*) as total
                    FROM tour_inclusionDetails as td
                    LEFT JOIN tour_inclusion as ti ON td.tourInclusionId = ti.id
                    LEFT JOIN place_attraction as pa ON td.tourAttractionId = pa.id
                    LEFT JOIN tour_category as tc ON td.tourCategoryId = tc.id" . $whereClause;

        $countStatement = $db->prepare($countSql);
        foreach ($params as $key => $val) {
            $countStatement->bindValue($key, $val, PDO::PARAM_INT);
        }
        $countStatement->execute();

        $totalRows = (int) $countStatement->fetch(PDO::FETCH_ASSOC)['total'];

        // Base query with filter applied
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
                LEFT JOIN tour_category as tc ON td.tourCategoryId = tc.id"
                . $whereClause . 
                " ORDER BY ti.orderBy ASC";

        if ($fetchAll) {
            $statement = $db->prepare($sql);
            foreach ($params as $key => $val) {
                $statement->bindValue($key, $val, PDO::PARAM_INT);
            }
            $statement->execute();

            $totalPages = 1;
            $page = 1;
            $limit = $totalRows;
        } else {
            $sql .= " LIMIT :limit OFFSET :offset";
            $offset = ($page - 1) * $limit;

            $statement = $db->prepare($sql);

            // Bind IN clause parameters
            foreach ($params as $key => $val) {
                $statement->bindValue($key, $val, PDO::PARAM_INT);
            }

            // Bind pagination parameters
            $statement->bindValue(':limit', $limit, PDO::PARAM_INT);
            $statement->bindValue(':offset', $offset, PDO::PARAM_INT);
            $statement->execute();

            $totalPages = $limit > 0 ? ceil($totalRows / $limit) : 1;
        }

        $result = $statement->fetchAll(PDO::FETCH_ASSOC);

        $messageArr['success'] = true;
        $messageArr['data'] = $result;
        $messageArr['pagination'] = array(
            'current_page' => $page,
            'limit' => $limit,
            'total_rows' => $totalRows,
            'total_pages' => (int) $totalPages,
            'is_paginated' => !$fetchAll
        );

        echo safe_json_encode($messageArr);

    } catch (Exception $e) {

        echo json_encode(array(
            'success' => false,
            'message' => $e->getMessage()
        ));

    }
?>